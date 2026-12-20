"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLang } from "./LangProvider";
import ScaledCard from "./ScaledCard";
import type { SavedInvite } from "./Editor";
import { emptyContent, type InviteData } from "@/lib/types";

const sample = (templateId: string, occasion: InviteData["occasion"], religion: InviteData["religion"], extra: Partial<InviteData["content"]>): InviteData => ({
  templateId, occasion, religion, language: "both", theme: {}, functions: [], photos: [],
  content: { ...emptyContent, ...extra },
});

const SAMPLES = [
  sample("m1-royal-rajasthani", "marriage", "hindu", { name1: "Priya", name2: "Rahul", mainDate: "2027-02-14", venueName: "Umaid Bhawan, Jodhpur" }),
  sample("r5-walima", "reception", "muslim", { name1: "Ayesha", name2: "Imran", mainDate: "2027-03-06", venueName: "Taj Banquet, Lucknow" }),
  sample("b3-royal-prince", "birthday", "jain", { name1: "Aarav", age: "1", mainDate: "2027-01-20", venueName: "Sunshine Hall, Indore" }),
];

const OCC = [
  { id: "marriage", ico: "💍" },
  { id: "reception", ico: "🥂" },
  { id: "birthday", ico: "🎂" },
  { id: "death", ico: "🪔" },
];

export default function Home() {
  const { t, lang } = useLang();
  const [mine, setMine] = useState<SavedInvite[]>([]);
  useEffect(() => setMine(JSON.parse(localStorage.getItem("nyota-invites") || "[]")), []);

  return (
    <main className="container">
      <section className="hero">
        <div>
          <span className="badge">{t("free")}</span>
          <h1>{t("heroTitle")}</h1>
          <p>{t("heroSub")}</p>
          <div className="row">
            <Link className="btn" href="/create">{t("start")} →</Link>
            <Link className="btn ghost" href="/templates">40 {t("designs")}</Link>
          </div>
        </div>
        <div className="hero-cards">
          {SAMPLES.map((s, i) => (
            <div key={i} className="mini" style={{ width: 200, left: `${8 + i * 28}%`, top: [40, 0, 60][i], transform: `rotate(${[-6, 0, 6][i]}deg)`, zIndex: i === 1 ? 2 : 1 }}>
              <ScaledCard data={s} />
            </div>
          ))}
        </div>
      </section>

      <h2 className="section-title">{t("chooseOccasion")}</h2>
      <div className="tiles">
        {OCC.map((o) => (
          <Link key={o.id} className="tile" href={`/create?occasion=${o.id}`}>
            <span className="ico">{o.ico}</span>
            {t(o.id)}
          </Link>
        ))}
      </div>

      <h2 className="section-title">{t("howItWorks")}</h2>
      <div className="steps">
        {["step1", "step2", "step3", "step4"].map((k, i) => (
          <div key={k}><b>{i + 1}</b>{t(k)}</div>
        ))}
      </div>

      {mine.length > 0 && (
        <>
          <h2 className="section-title">{t("myInvites")}</h2>
          <div className="myinvites">
            {mine.map((m) => (
              <div key={m.id} className="mi">
                <span><b>{m.name}</b> <span className="hint">· {t(m.occasion)} · {new Date(m.at).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN")}</span></span>
                <span className="row">
                  <Link className="btn small ghost" href={`/i/${m.code}`}>{t("openInvite")}</Link>
                  <Link className="btn small" href={`/edit/${m.id}?token=${m.token}`}>{t("edit")}</Link>
                </span>
              </div>
            ))}
          </div>
        </>
      )}
      <footer className="footer">Nyota · न्योता — {t("tagline")}</footer>
    </main>
  );
}
