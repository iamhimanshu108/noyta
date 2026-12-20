import { ImageResponse } from "next/og";
import { getInviteByCode } from "@/lib/invites";
import { resolveLook } from "@/lib/themes";
import { CARD } from "@/lib/i18n";

export const runtime = "nodejs";

export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const inv = await getInviteByCode(code);
  if (!inv) return new Response("Not found", { status: 404 });
  const look = resolveLook(inv.data.templateId, inv.data.theme);
  const tpl = look.tpl;
  const p = look.palette;
  const c = inv.data.content;
  // Latin-only text for the share preview (Satori needs a font per script).
  const latin = (s: string) => (/^[\x00-\x7F]*$/.test(s) ? s : "");
  const who = [latin(c.name1), latin(c.name2)].filter(Boolean).join(" & ");
  const hero = inv.data.photos.find((x) => x.role === "hero") ?? inv.data.photos[0];
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", background: `linear-gradient(135deg, ${p.bg}, ${p.bg2})`, color: p.ink, fontFamily: "serif" }}>
        {hero && <img src={hero.dataUrl} width={420} height={630} style={{ objectFit: "cover" }} />}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: `6px solid ${p.accent}`, margin: 30, padding: 30 }}>
          <div style={{ fontSize: 34, color: p.accent, letterSpacing: 4 }}>{CARD[inv.data.occasion].heading.en.toUpperCase()}</div>
          <div style={{ fontSize: who.length > 24 ? 56 : 78, color: p.accent, marginTop: 20, textAlign: "center" }}>{who || "You are invited"}</div>
          {c.mainDate && <div style={{ fontSize: 32, marginTop: 24 }}>{new Date(c.mainDate + "T00:00:00Z").toDateString()}</div>}
          {latin(c.venueName) && <div style={{ fontSize: 28, marginTop: 8 }}>{latin(c.venueName)}</div>}
          <div style={{ fontSize: 22, marginTop: 30, opacity: 0.7 }}>Nyota · Invite your beloved ones</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
