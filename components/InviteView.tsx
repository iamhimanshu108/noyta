"use client";

import { useEffect, useState } from "react";
import ScaledCard from "./ScaledCard";
import ShareBar from "./ShareBar";
import ExportTools from "./ExportTools";
import { useLang } from "./LangProvider";
import { CARD, formatDate } from "@/lib/i18n";
import type { InviteData } from "@/lib/types";

function mapLink(name: string, address: string, url: string) {
  if (url) return url;
  const q = [name, address].filter(Boolean).join(", ");
  return q ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}` : "";
}

export default function InviteView({ data, code }: { data: InviteData; code: string }) {
  const { t, lang } = useLang();
  const [url, setUrl] = useState("");
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    setUrl(window.location.origin + "/i/" + code);
    const first = [data.content.mainDate, ...data.functions.map((f) => f.date)].filter(Boolean).sort()[0];
    if (first) {
      const d = Math.ceil((new Date(first + "T00:00:00").getTime() - Date.now()) / 86400000);
      if (d > 0) setDays(d);
    }
  }, [code, data]);

  const c = data.content;
  const who = c.name2 ? `${c.name1} & ${c.name2}` : c.name1;
  const heading = CARD[data.occasion].heading;
  const events = [
    ...(c.mainDate || c.venueName ? [{ name: lang === "hi" ? heading.hi : heading.en, date: c.mainDate, time: c.mainTime, venueName: c.venueName, venueAddress: c.venueAddress, mapUrl: c.mapUrl, dressCode: "" }] : []),
    ...data.functions.filter((f) => f.name),
  ];

  return (
    <main className="invite-page">
      <div className="invite-card-wrap"><ScaledCard data={data} /></div>
      {days !== null && data.occasion !== "death" && (
        <div className="countdown"><b>{days}</b> {t("daysToGo")}</div>
      )}
      <ShareBar url={url} text={`${who} · ${lang === "hi" ? heading.hi : heading.en}`} />

      {events.length > 0 && (
        <>
          <h2 className="section-title">{t("programme")}</h2>
          <div className="timeline">
            {events.map((f, i) => {
              const m = mapLink(f.venueName, f.venueAddress, f.mapUrl);
              return (
                <div key={i} className="tl">
                  <b>{f.name}</b>
                  <div>{[formatDate(f.date, lang), f.time].filter(Boolean).join(" · ")}</div>
                  {f.venueName && <div><b style={{ fontSize: 14 }}>{f.venueName}</b></div>}
                  {f.venueAddress && <div>{f.venueAddress}</div>}
                  {f.dressCode && <div>Dress code: {f.dressCode}</div>}
                  {m && <div><a href={m} target="_blank" rel="noopener noreferrer">📍 {t("map")}</a></div>}
                </div>
              );
            })}
          </div>
        </>
      )}

      {data.photos.length > 0 && (
        <>
          <h2 className="section-title">{t("gallery")}</h2>
          <div className="pgallery">
            {data.photos.map((p, i) => <img key={i} src={p.dataUrl} alt="" />)}
          </div>
        </>
      )}

      <ExportTools data={data} fileBase={`nyota-${code}`} />

      <footer className="footer">
        <a href="/">Nyota · न्योता</a> — {t("tagline")}
        <br />
        <a href={`mailto:?subject=${encodeURIComponent("Report invitation " + code)}`} style={{ color: "#999" }}>{t("report")}</a>
      </footer>
    </main>
  );
}
