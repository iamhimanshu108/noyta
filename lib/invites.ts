import "server-only";
import { createHash, randomBytes } from "crypto";
import { customAlphabet } from "nanoid";
import { sql } from "./db";
import { TEMPLATES } from "./templates";
import { BACKGROUNDS, COLOR_THEMES, NAME_STYLES } from "./themes";
import type { InviteData, InviteFunction, InvitePhoto } from "./types";
import { emptyContent } from "./types";

const shortId = customAlphabet("23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ", 7);

export const MAX_PHOTOS = 8;
const MAX_PHOTO_CHARS = 700_000; // ~500 KB JPEG as data URL
const MAX_FUNCTIONS = 15;

export function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

function str(v: unknown, max = 500): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

/** Validate and clean what the browser sent. Throws a message on bad input. */
export function cleanInput(body: unknown): InviteData {
  const b = (body ?? {}) as Record<string, unknown>;
  const tpl = TEMPLATES.find((t) => t.id === b.templateId);
  if (!tpl) throw new Error("Unknown template");
  const religion = ["hindu", "muslim", "buddhist", "jain"].includes(b.religion as string) ? (b.religion as InviteData["religion"]) : "hindu";
  const language = ["en", "hi", "both"].includes(b.language as string) ? (b.language as InviteData["language"]) : "en";
  const rc = (b.content ?? {}) as Record<string, unknown>;
  const content = { ...emptyContent };
  for (const k of Object.keys(emptyContent) as (keyof typeof emptyContent)[]) {
    content[k] = str(rc[k], k === "message" || k === "venueAddress" || k === "hosts" ? 600 : 200);
  }
  if (!content.name1.trim()) throw new Error("Name is required");
  const fns: InviteFunction[] = (Array.isArray(b.functions) ? b.functions : []).slice(0, MAX_FUNCTIONS).map((f: Record<string, unknown>) => ({
    name: str(f?.name, 80),
    date: str(f?.date, 20),
    time: str(f?.time, 40),
    venueName: str(f?.venueName, 150),
    venueAddress: str(f?.venueAddress, 400),
    mapUrl: str(f?.mapUrl, 500),
    dressCode: str(f?.dressCode, 100),
  }));
  const photos: InvitePhoto[] = (Array.isArray(b.photos) ? b.photos : [])
    .slice(0, MAX_PHOTOS)
    .filter((p: Record<string, unknown>) => typeof p?.dataUrl === "string" && /^data:image\/(jpeg|png|webp);base64,/.test(p.dataUrl as string))
    .map((p: Record<string, unknown>) => {
      if ((p.dataUrl as string).length > MAX_PHOTO_CHARS) throw new Error("Photo too large");
      return { dataUrl: p.dataUrl as string, role: p.role === "hero" ? "hero" : "gallery" };
    });
  for (const u of [content.mapUrl, ...fns.map((f) => f.mapUrl)]) {
    if (u && !/^https:\/\//.test(u)) throw new Error("Map links must start with https://");
  }
  const rt = (b.theme ?? {}) as Record<string, unknown>;
  const theme: InviteData["theme"] = {};
  if (COLOR_THEMES.some((c) => c.id === rt.palette)) theme.palette = rt.palette as string;
  if (BACKGROUNDS.some((x) => x.id === rt.background)) theme.background = rt.background as string;
  if (NAME_STYLES.some((x) => x.id === rt.nameStyle)) theme.nameStyle = rt.nameStyle as string;
  return { templateId: tpl.id, occasion: tpl.occasion, religion, language, theme, content, functions: fns, photos };
}

async function writeChildren(inviteId: string, data: InviteData) {
  const db = sql();
  await db`DELETE FROM functions WHERE invite_id = ${inviteId}`;
  await db`DELETE FROM photos WHERE invite_id = ${inviteId}`;
  for (let i = 0; i < data.functions.length; i++) {
    const f = data.functions[i];
    await db`INSERT INTO functions (invite_id, name, starts_at, time_text, venue_name, venue_address, map_url, dress_code, sort_order)
      VALUES (${inviteId}, ${f.name}, ${f.date}, ${f.time}, ${f.venueName}, ${f.venueAddress}, ${f.mapUrl}, ${f.dressCode}, ${i})`;
  }
  for (let i = 0; i < data.photos.length; i++) {
    const p = data.photos[i];
    await db`INSERT INTO photos (invite_id, data_url, role, sort_order) VALUES (${inviteId}, ${p.dataUrl}, ${p.role}, ${i})`;
  }
}

export async function createInvite(data: InviteData, ip: string) {
  const db = sql();
  const recent = (await db`SELECT count(*)::int AS n FROM invites WHERE creator_ip = ${ip} AND created_at > now() - interval '1 hour'`) as { n: number }[];
  if (recent[0].n >= 20) throw new Error("Too many invitations from this network. Please try again in an hour.");
  const token = randomBytes(18).toString("base64url");
  let code = shortId();
  for (let i = 0; i < 3; i++) {
    const exists = (await db`SELECT 1 FROM invites WHERE short_code = ${code}`) as unknown[];
    if (!exists.length) break;
    code = shortId();
  }
  const rows = (await db`INSERT INTO invites (short_code, edit_token_hash, template_id, occasion, religion, language, theme, content, creator_ip)
    VALUES (${code}, ${hashToken(token)}, ${data.templateId}, ${data.occasion}, ${data.religion}, ${data.language}, ${JSON.stringify(data.theme)}, ${JSON.stringify(data.content)}, ${ip})
    RETURNING id`) as { id: string }[];
  const id = rows[0].id;
  await writeChildren(id, data);
  return { id, code, token };
}

export async function updateInvite(id: string, token: string, data: InviteData) {
  const db = sql();
  const rows = (await db`UPDATE invites SET template_id = ${data.templateId}, occasion = ${data.occasion}, religion = ${data.religion}, language = ${data.language},
      theme = ${JSON.stringify(data.theme)}, content = ${JSON.stringify(data.content)}, updated_at = now()
    WHERE id = ${id} AND edit_token_hash = ${hashToken(token)} RETURNING short_code`) as { short_code: string }[];
  if (!rows.length) return null;
  await writeChildren(id, data);
  return { id, code: rows[0].short_code };
}

type InviteRow = {
  id: string; short_code: string; template_id: string; occasion: InviteData["occasion"]; religion: InviteData["religion"];
  language: InviteData["language"]; theme: InviteData["theme"]; content: InviteData["content"]; views: number; edit_token_hash: string;
};

async function loadChildren(row: InviteRow) {
  const db = sql();
  const fns = (await db`SELECT name, starts_at, time_text, venue_name, venue_address, map_url, dress_code FROM functions WHERE invite_id = ${row.id} ORDER BY sort_order`) as Record<string, string | null>[];
  const photos = (await db`SELECT data_url, role FROM photos WHERE invite_id = ${row.id} ORDER BY sort_order`) as { data_url: string; role: string }[];
  const data: InviteData = {
    templateId: row.template_id,
    occasion: row.occasion,
    religion: row.religion,
    language: row.language,
    theme: row.theme ?? {},
    content: { ...emptyContent, ...(row.content ?? {}) },
    functions: fns.map((f) => ({
      name: f.name ?? "", date: f.starts_at ?? "", time: f.time_text ?? "", venueName: f.venue_name ?? "",
      venueAddress: f.venue_address ?? "", mapUrl: f.map_url ?? "", dressCode: f.dress_code ?? "",
    })),
    photos: photos.map((p) => ({ dataUrl: p.data_url, role: p.role === "hero" ? "hero" : "gallery" })),
  };
  return data;
}

export async function getInviteByCode(code: string, countView = false) {
  const db = sql();
  const rows = (countView
    ? await db`UPDATE invites SET views = views + 1 WHERE short_code = ${code} AND status = 'published' RETURNING *`
    : await db`SELECT * FROM invites WHERE short_code = ${code} AND status = 'published'`) as InviteRow[];
  if (!rows.length) return null;
  return { id: rows[0].id, code: rows[0].short_code, views: rows[0].views, data: await loadChildren(rows[0]) };
}

export async function getInviteForEdit(id: string, token: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const db = sql();
  const rows = (await db`SELECT * FROM invites WHERE id = ${id} AND edit_token_hash = ${hashToken(token)}`) as InviteRow[];
  if (!rows.length) return null;
  return { id: rows[0].id, code: rows[0].short_code, data: await loadChildren(rows[0]) };
}
