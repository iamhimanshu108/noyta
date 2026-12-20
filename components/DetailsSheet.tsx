"use client";

import { resolveLook } from "@/lib/themes";
import { CARD, CARD_COMMON, formatDate } from "@/lib/i18n";
import type { InviteData } from "@/lib/types";

/** Second PDF page: full programme with venues. 540 x 960. */
export default function DetailsSheet({ data, id }: { data: InviteData; id: string }) {
  const look = resolveLook(data.templateId, data.theme);
  const tpl = look.tpl;
  const p = look.palette;
  const lang: "en" | "hi" = data.language === "en" ? "en" : "hi";
  const c = data.content;
  const items = [
    ...(c.mainDate || c.venueName
      ? [{ name: lang === "en" ? CARD[data.occasion].heading.en : CARD[data.occasion].heading.hi, date: c.mainDate, time: c.mainTime, venueName: c.venueName, venueAddress: c.venueAddress, mapUrl: c.mapUrl, dressCode: "" }]
      : []),
    ...data.functions.filter((f) => f.name),
  ];
  return (
    <div id={id} className="card" style={{ width: 540, height: 960, background: `linear-gradient(160deg, ${p.bg}, ${p.bg2})`, color: p.ink, padding: 48, textAlign: "left", fontFamily: "var(--font-body), var(--font-deva-body)" }}>
      <div style={{ border: `2px solid ${p.accent}`, position: "absolute", inset: 20 }} />
      <div style={{ position: "relative", fontFamily: "var(--font-serif), var(--font-yatra)", color: p.accent, fontSize: 32, textAlign: "center", marginBottom: 20 }}>
        {lang === "en" ? CARD_COMMON.programme.en : CARD_COMMON.programme.hi}
      </div>
      {items.map((f, i) => (
        <div key={i} style={{ position: "relative", borderBottom: `1px solid ${p.accent}55`, padding: "10px 0" }}>
          <div style={{ fontWeight: 700, fontSize: 19, color: p.accent }}>{f.name}</div>
          <div style={{ fontSize: 14 }}>
            {f.date ? formatDate(f.date, lang) : ""} {f.time ? `· ${f.time}` : ""}
          </div>
          {f.venueName && <div style={{ fontSize: 14, fontWeight: 600 }}>{f.venueName}</div>}
          {f.venueAddress && <div style={{ fontSize: 13, opacity: 0.85, whiteSpace: "pre-line" }}>{f.venueAddress}</div>}
          {f.dressCode && <div style={{ fontSize: 13, opacity: 0.85 }}>Dress code: {f.dressCode}</div>}
          {f.mapUrl && <div style={{ fontSize: 11, opacity: 0.75, wordBreak: "break-all" }}>{f.mapUrl}</div>}
        </div>
      ))}
      {c.rsvp && <div style={{ position: "relative", marginTop: 18, fontSize: 15 }}>{lang === "en" ? CARD_COMMON.rsvp.en : CARD_COMMON.rsvp.hi}: {c.rsvp}</div>}
      <div style={{ position: "absolute", bottom: 34, left: 0, right: 0, textAlign: "center", fontSize: 12, opacity: 0.6 }}>Made with Nyota · न्योता</div>
    </div>
  );
}
