"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ScaledCard from "./ScaledCard";
import ShareBar from "./ShareBar";
import ExportTools from "./ExportTools";
import { useLang } from "./LangProvider";
import { FIELD_LABELS } from "@/lib/i18n";
import { getTemplate, OCCASION_FUNCTIONS, RELIGIONS, templatesFor } from "@/lib/templates";
import { backgroundsFor, NAME_STYLES, resolveLook, themesFor } from "@/lib/themes";
import { BackgroundLayer } from "./Backgrounds";
import type { InviteTheme } from "@/lib/types";
import { emptyContent, emptyFunction, type CardLang, type InviteContent, type InviteData, type InviteFunction, type Occasion, type Religion } from "@/lib/types";

const OCCASIONS: { id: Occasion; ico: string }[] = [
  { id: "marriage", ico: "💍" },
  { id: "reception", ico: "🥂" },
  { id: "birthday", ico: "🎂" },
  { id: "death", ico: "🪔" },
];
const RELIGION_LIST: Religion[] = ["hindu", "muslim", "buddhist", "jain"];

async function compressImage(file: File, max = 1200, quality = 0.8): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const im = new Image();
      im.onload = () => res(im);
      im.onerror = rej;
      im.src = url;
    });
    const r = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.round(img.width * r);
    c.height = Math.round(img.height * r);
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", quality);
  } finally {
    URL.revokeObjectURL(url);
  }
}

export interface SavedInvite { id: string; code: string; token: string; name: string; occasion: Occasion; at: string }

export function rememberInvite(s: SavedInvite) {
  const list: SavedInvite[] = JSON.parse(localStorage.getItem("nyota-invites") || "[]");
  const next = [s, ...list.filter((x) => x.id !== s.id)].slice(0, 30);
  localStorage.setItem("nyota-invites", JSON.stringify(next));
}

interface Props {
  initial?: InviteData;
  initialOccasion?: Occasion;
  initialReligion?: Religion;
  initialTemplate?: string;
  editId?: string;
  editToken?: string;
  editCode?: string;
}

export default function Editor({ initial, initialOccasion, initialReligion, initialTemplate, editId, editToken, editCode }: Props) {
  const { lang: ui, t } = useLang();
  const [step, setStep] = useState(initial || initialTemplate ? 4 : initialOccasion ? 2 : 1);
  const [occasion, setOccasion] = useState<Occasion>(initial?.occasion ?? initialOccasion ?? "marriage");
  const [religion, setReligion] = useState<Religion>(initial?.religion ?? initialReligion ?? "hindu");
  const [language, setLanguage] = useState<CardLang>(initial?.language ?? "both");
  const [templateId, setTemplateId] = useState(initial?.templateId ?? initialTemplate ?? "");
  const [content, setContent] = useState<InviteContent>(initial?.content ?? emptyContent);
  const [functions, setFunctions] = useState<InviteFunction[]>(initial?.functions ?? []);
  const [photos, setPhotos] = useState(initial?.photos ?? []);
  const [theme, setTheme] = useState<InviteTheme>(initial?.theme ?? {});
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState<{ id: string; code: string; token: string } | null>(null);
  const [origin, setOrigin] = useState("");

  useEffect(() => setOrigin(window.location.origin), []);

  const options = useMemo(() => templatesFor(occasion, religion), [occasion, religion]);
  useEffect(() => {
    if (!options.find((o) => o.id === templateId) && step >= 3 && !initial) setTemplateId(options[0]?.id ?? "");
  }, [options, templateId, step, initial]);

  const data: InviteData = {
    templateId: templateId || options[0]?.id || "m1-royal-rajasthani",
    occasion,
    religion,
    language,
    theme,
    content,
    functions,
    photos,
  };

  const labels = FIELD_LABELS[occasion];
  const L = (k: string, fallback: string) => {
    const e = labels[k];
    return e ? e[ui] : t(fallback);
  };
  const ph = (k: string) => labels[k]?.ph ?? "";
  const set = (k: keyof InviteContent) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setContent({ ...content, [k]: e.target.value });

  const fnSuggestions = occasion === "marriage" ? (ui === "hi" ? RELIGIONS[religion].eventWordsHi : RELIGIONS[religion].eventWords) : OCCASION_FUNCTIONS[occasion][ui];

  const updFn = (i: number, k: keyof InviteFunction, v: string) => setFunctions(functions.map((f, j) => (j === i ? { ...f, [k]: v } : f)));
  const moveFn = (i: number) => {
    if (i === 0) return;
    const n = [...functions];
    [n[i - 1], n[i]] = [n[i], n[i - 1]];
    setFunctions(n);
  };

  const addPhotos = async (files: FileList | null) => {
    if (!files) return;
    const room = 8 - photos.length;
    const list = Array.from(files).slice(0, room);
    const out = [...photos];
    for (const f of list) {
      try {
        const d = await compressImage(f);
        out.push({ dataUrl: d, role: out.some((p) => p.role === "hero") ? "gallery" : "hero" });
      } catch {
        setErr("Could not read one of the photos.");
      }
    }
    setPhotos(out);
  };

  const save = async () => {
    setErr("");
    if (!content.name1.trim()) {
      setErr(t("required"));
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(editId ? `/api/invites/${editId}` : "/api/invites", {
        method: editId ? "PUT" : "POST",
        headers: { "content-type": "application/json", ...(editToken ? { "x-edit-token": editToken } : {}) },
        body: JSON.stringify(data),
      });
      const j = await res.json();
      if (!res.ok) throw new Error(j.error || "Failed");
      const token = editToken ?? j.token;
      setDone({ id: j.id, code: j.code, token });
      rememberInvite({ id: j.id, code: j.code, token, name: content.name2 ? `${content.name1} & ${content.name2}` : content.name1, occasion, at: new Date().toISOString() });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const stepNames = [t("chooseOccasion"), t("chooseReligion"), t("chooseTemplate"), t("fillDetails")];

  if (done) {
    const shareUrl = `${origin}/i/${done.code}`;
    const editUrl = `${origin}/edit/${done.id}?token=${done.token}`;
    const title = content.name2 ? `${content.name1} & ${content.name2}` : content.name1;
    return (
      <div className="container">
        <div className="editor">
          <div>
            <div className="success">
              <h2>🎉 {t("published")}</h2>
              <span className="label">{t("shareLink")}</span>
              <div className="linkbox">
                <input readOnly value={shareUrl} onFocus={(e) => e.target.select()} />
                <a className="btn small" href={shareUrl} target="_blank" rel="noreferrer">{t("openInvite")}</a>
              </div>
              <ShareBar url={shareUrl} text={title} />
              <span className="label">{t("editLink")}</span>
              <div className="linkbox">
                <input readOnly value={editUrl} onFocus={(e) => e.target.select()} />
                <button className="btn small ghost" onClick={() => navigator.clipboard.writeText(editUrl)}>{t("copy")}</button>
              </div>
              <ExportTools data={data} fileBase={`nyota-${done.code}`} />
              <div className="row" style={{ justifyContent: "center" }}>
                <button className="btn ghost small" onClick={() => setDone(null)}>{t("edit")}</button>
                <Link className="btn ghost small" href="/">{t("start")}</Link>
              </div>
            </div>
          </div>
          <div className="preview-col">
            <div className="preview-frame"><ScaledCard data={data} /></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="wizard-head">
        {stepNames.map((s, i) => (
          <span key={i} className={step === i + 1 ? "on" : ""} onClick={() => (i + 1 < step || (i + 1 <= 4 && templateId)) && setStep(i + 1)} style={{ cursor: "pointer" }}>
            {i + 1}. {s}
          </span>
        ))}
      </div>

      {step === 1 && (
        <>
          <h2 className="section-title">{t("chooseOccasion")}</h2>
          <div className="tiles">
            {OCCASIONS.map((o) => (
              <button key={o.id} className={"tile" + (occasion === o.id ? " on" : "")} onClick={() => { setOccasion(o.id); setStep(2); }}>
                <span className="ico">{o.ico}</span>
                {t(o.id)}
              </button>
            ))}
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <h2 className="section-title">{t("chooseReligion")}</h2>
          <span className="label">{t("religion")}</span>
          <div className="chips">
            {RELIGION_LIST.map((r) => (
              <button key={r} className={"chip" + (religion === r ? " on" : "")} onClick={() => setReligion(r)}>{t(r)}</button>
            ))}
          </div>
          <span className="label">{t("cardLanguage")}</span>
          <div className="chips">
            {(["en", "hi", "both"] as CardLang[]).map((l) => (
              <button key={l} className={"chip" + (language === l ? " on" : "")} onClick={() => setLanguage(l)}>
                {t(l === "en" ? "langEn" : l === "hi" ? "langHi" : "langBoth")}
              </button>
            ))}
          </div>
          <div className="row" style={{ marginTop: 22 }}>
            <button className="btn ghost" onClick={() => setStep(1)}>{t("back")}</button>
            <button className="btn" onClick={() => setStep(3)}>{t("next")}</button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h2 className="section-title">
            {t("chooseTemplate")} <span className="hint">({options.length} {t("designs")} · {t(occasion)} · {t(religion)})</span>
          </h2>
          <div className="gallery">
            {options.map((o) => (
              <button key={o.id} className={"g-item" + (templateId === o.id ? " on" : "")} onClick={() => { setTemplateId(o.id); setStep(4); window.scrollTo({ top: 0 }); }}>
                <div className="thumb">
                  {o.isNew && <span className="g-new">{ui === "hi" ? "नया" : "New"}</span>}
                  <ScaledCard data={{ ...data, templateId: o.id, theme: {} }} sample />
                </div>
                <div className="name">{ui === "hi" ? o.nameHi : o.nameEn}</div>
                <div className="desc">{o.descEn}</div>
              </button>
            ))}
          </div>
          <div className="row" style={{ marginTop: 22 }}>
            <button className="btn ghost" onClick={() => setStep(2)}>{t("back")}</button>
          </div>
        </>
      )}

      {step === 4 && (
        <div className="editor">
          <div>
            <div className="panel">
              <h3>{t("details")}</h3>
              <div className="row">
                <label className="field"><span>{t("chooseTemplate")}</span>
                  <select value={data.templateId} onChange={(e) => setTemplateId(e.target.value)}>
                    {options.map((o) => <option key={o.id} value={o.id}>{ui === "hi" ? o.nameHi : o.nameEn}</option>)}
                  </select>
                </label>
                <label className="field"><span>{t("cardLanguage")}</span>
                  <select value={language} onChange={(e) => setLanguage(e.target.value as CardLang)}>
                    <option value="en">{t("langEn")}</option>
                    <option value="hi">{t("langHi")}</option>
                    <option value="both">{t("langBoth")}</option>
                  </select>
                </label>
              </div>
              <div className="row">
                <label className="field"><span>{L("name1", "name")} *</span><input value={content.name1} onChange={set("name1")} placeholder={ph("name1")} /></label>
                {labels.age && <label className="field"><span>{L("age", "age")}</span><input value={content.age} onChange={set("age")} placeholder={ph("age")} /></label>}
              </div>
              {labels.family1 && <label className="field"><span>{L("family1", "family")}</span><input value={content.family1} onChange={set("family1")} placeholder={ph("family1")} /></label>}
              {labels.name2 && (
                <>
                  <label className="field"><span>{L("name2", "name")}</span><input value={content.name2} onChange={set("name2")} placeholder={ph("name2")} /></label>
                  <label className="field"><span>{L("family2", "family")}</span><input value={content.family2} onChange={set("family2")} placeholder={ph("family2")} /></label>
                </>
              )}
              {labels.dob && (
                <div className="row">
                  <label className="field"><span>{L("dob", "date")}</span><input type="date" value={content.dob} onChange={set("dob")} /></label>
                  <label className="field"><span>{L("dod", "date")}</span><input type="date" value={content.dod} onChange={set("dod")} /></label>
                </div>
              )}
              <label className="field"><span>{t("message")}</span><textarea rows={2} value={content.message} onChange={set("message")} /></label>
              <label className="field"><span>{t("hosts")}</span><textarea rows={2} value={content.hosts} onChange={set("hosts")} /></label>
              <label className="field"><span>{t("rsvp")}</span><input value={content.rsvp} onChange={set("rsvp")} placeholder="+91 98765 43210" /></label>
            </div>

            <div className="panel">
              <h3>{ui === "hi" ? "रंग और बैकग्राउंड" : "Colours and background"}</h3>
              <div className="pick-label">{ui === "hi" ? "रंग" : "Colour theme"}</div>
              <div className="swatches">
                <button className={"sw" + (!theme.palette ? " on" : "")} onClick={() => setTheme({ ...theme, palette: undefined })} title={ui === "hi" ? "डिज़ाइन जैसा" : "Design colours"}>
                  <span style={{ background: `linear-gradient(135deg, ${getTemplate(data.templateId).palette.bg} 50%, ${getTemplate(data.templateId).palette.accent} 50%)` }} />
                  <em>{ui === "hi" ? "मूल" : "Original"}</em>
                </button>
                {themesFor(occasion).map((c) => (
                  <button key={c.id} className={"sw" + (theme.palette === c.id ? " on" : "")} onClick={() => setTheme({ ...theme, palette: c.id })} title={ui === "hi" ? c.nameHi : c.nameEn}>
                    <span style={{ background: `linear-gradient(135deg, ${c.palette.bg} 50%, ${c.palette.accent} 50%)` }} />
                    <em>{ui === "hi" ? c.nameHi : c.nameEn}</em>
                  </button>
                ))}
              </div>
              <div className="pick-label">{ui === "hi" ? "बैकग्राउंड" : "Background"}</div>
              <div className="bg-tiles">
                {backgroundsFor(occasion).map((b) => {
                  const look = resolveLook(data.templateId, { ...theme, background: b.id });
                  const on = (theme.background ?? "default") === b.id;
                  return (
                    <button key={b.id} className={"bgt" + (on ? " on" : "")} onClick={() => setTheme({ ...theme, background: b.id === "default" ? undefined : b.id })}>
                      <div className="bgt-prev" style={{ background: `linear-gradient(160deg, ${look.palette.bg}, ${look.palette.bg2})` }}>
                        <div className="bgt-scale"><BackgroundLayer bg={look.background} p={look.palette} /></div>
                      </div>
                      <em>{ui === "hi" ? b.nameHi : b.nameEn}</em>
                    </button>
                  );
                })}
              </div>
              <div className="pick-label">{ui === "hi" ? "नाम की लिखावट" : "Name lettering"}</div>
              <div className="chips">
                {NAME_STYLES.map((n) => (
                  <button key={n.id} className={"chip" + ((theme.nameStyle ?? "default") === n.id ? " on" : "")} onClick={() => setTheme({ ...theme, nameStyle: n.id === "default" ? undefined : n.id })}>
                    {ui === "hi" ? n.nameHi : n.nameEn}
                  </button>
                ))}
              </div>
            </div>
            <div className="panel">
              <h3>{t("venue")}</h3>
              <div className="row">
                <label className="field"><span>{L("mainDate", "date")}</span><input type="date" value={content.mainDate} onChange={set("mainDate")} /></label>
                <label className="field"><span>{t("time")}</span><input value={content.mainTime} onChange={set("mainTime")} placeholder="7:00 PM onwards" /></label>
              </div>
              <label className="field"><span>{t("venueName")}</span><input value={content.venueName} onChange={set("venueName")} placeholder="Hotel Grand Palace" /></label>
              <label className="field"><span>{t("venueAddress")}</span><textarea rows={2} value={content.venueAddress} onChange={set("venueAddress")} /></label>
              <label className="field"><span>{t("mapUrl")}</span><input value={content.mapUrl} onChange={set("mapUrl")} placeholder="https://maps.app.goo.gl/..." /></label>
            </div>

            <div className="panel">
              <h3>{t("functions")}</h3>
              <datalist id="fn-names">{fnSuggestions.map((s) => <option key={s} value={s} />)}</datalist>
              {functions.map((f, i) => (
                <div key={i} className="fn-box">
                  <div className="row">
                    <label className="field"><span>{t("functionName")}</span><input list="fn-names" value={f.name} onChange={(e) => updFn(i, "name", e.target.value)} /></label>
                    <label className="field"><span>{t("date")}</span><input type="date" value={f.date} onChange={(e) => updFn(i, "date", e.target.value)} /></label>
                    <label className="field"><span>{t("time")}</span><input value={f.time} onChange={(e) => updFn(i, "time", e.target.value)} /></label>
                  </div>
                  <div className="row">
                    <label className="field"><span>{t("venueName")}</span><input value={f.venueName} onChange={(e) => updFn(i, "venueName", e.target.value)} /></label>
                    <label className="field"><span>{t("dressCode")}</span><input value={f.dressCode} onChange={(e) => updFn(i, "dressCode", e.target.value)} /></label>
                  </div>
                  <label className="field"><span>{t("venueAddress")}</span><input value={f.venueAddress} onChange={(e) => updFn(i, "venueAddress", e.target.value)} /></label>
                  <label className="field"><span>{t("mapUrl")}</span><input value={f.mapUrl} onChange={(e) => updFn(i, "mapUrl", e.target.value)} /></label>
                  <div className="row">
                    {i > 0 && <button className="btn ghost small" onClick={() => moveFn(i)}>↑ {t("up")}</button>}
                    <button className="btn ghost small" onClick={() => setFunctions(functions.filter((_, j) => j !== i))}>{t("remove")}</button>
                  </div>
                </div>
              ))}
              <div className="chips">
                {fnSuggestions.map((s) => (
                  <button key={s} className="chip" onClick={() => setFunctions([...functions, { ...emptyFunction, name: s }])}>+ {s}</button>
                ))}
                <button className="chip" onClick={() => setFunctions([...functions, { ...emptyFunction }])}>+ {t("addFunction")}</button>
              </div>
            </div>

            <div className="panel">
              <h3>{t("photos")}</h3>
              <p className="hint">{getTemplate(data.templateId).usesPhoto ? "" : "This design does not show photos on the card. Photos still appear on the invitation page and in the PDF."}</p>
              <div className="photos-grid">
                {photos.map((p, i) => (
                  <div key={i} className={"ph" + (p.role === "hero" ? " hero" : "")}>
                    <img src={p.dataUrl} alt="" />
                    <div className="acts">
                      <button onClick={() => setPhotos(photos.map((x, j) => ({ ...x, role: j === i ? "hero" : "gallery" })))}>{p.role === "hero" ? "★" : t("makeMain")}</button>
                      <button onClick={() => setPhotos(photos.filter((_, j) => j !== i))}>✕</button>
                    </div>
                  </div>
                ))}
              </div>
              {photos.length < 8 && (
                <label className="btn ghost small" style={{ marginTop: 10 }}>
                  + {t("addPhotos")}
                  <input type="file" accept="image/*" multiple hidden onChange={(e) => { addPhotos(e.target.files); e.target.value = ""; }} />
                </label>
              )}
            </div>

            {err && <div className="error">{err}</div>}
            <div className="row">
              {!initial && <button className="btn ghost" onClick={() => setStep(3)}>{t("back")}</button>}
              <button className="btn" onClick={save} disabled={busy}>{busy ? t("saving") : editId ? t("saveChanges") : t("publish")}</button>
              {editCode && <a className="btn ghost" href={`/i/${editCode}`} target="_blank" rel="noreferrer">{t("openInvite")}</a>}
            </div>
          </div>
          <div className="preview-col">
            <div className="hint" style={{ textAlign: "center", marginBottom: 6 }}>{t("preview")}</div>
            <div className="preview-frame"><ScaledCard data={data} /></div>
          </div>
        </div>
      )}
    </div>
  );
}
