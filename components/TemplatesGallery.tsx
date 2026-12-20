"use client";

import Link from "next/link";
import { useState } from "react";
import ScaledCard from "./ScaledCard";
import { useLang } from "./LangProvider";
import { templatesFor } from "@/lib/templates";
import { emptyContent, type CardLang, type Occasion, type Religion } from "@/lib/types";

const OCCS: Occasion[] = ["marriage", "reception", "birthday", "death"];
const RELS: Religion[] = ["hindu", "muslim", "buddhist", "jain"];

export default function TemplatesGallery() {
  const { t, lang } = useLang();
  const [religion, setReligion] = useState<Religion>("hindu");
  const [cardLang, setCardLang] = useState<CardLang>("both");
  return (
    <main className="container">
      <div className="chips" style={{ marginTop: 10 }}>
        {RELS.map((r) => <button key={r} className={"chip" + (religion === r ? " on" : "")} onClick={() => setReligion(r)}>{t(r)}</button>)}
        <span style={{ width: 16 }} />
        {(["en", "hi", "both"] as CardLang[]).map((l) => (
          <button key={l} className={"chip" + (cardLang === l ? " on" : "")} onClick={() => setCardLang(l)}>{t(l === "en" ? "langEn" : l === "hi" ? "langHi" : "langBoth")}</button>
        ))}
      </div>
      {OCCS.map((o) => (
        <section key={o}>
          <h2 className="section-title">{t(o)}</h2>
          <div className="gallery">
            {templatesFor(o, religion).map((tp) => (
              <Link key={tp.id} href={`/create?occasion=${o}&template=${tp.id}&religion=${religion}`} className="g-item" style={{ textDecoration: "none", color: "inherit" }}>
                <div className="thumb">
                  {tp.isNew && <span className="g-new">New</span>}
                  <ScaledCard sample data={{ templateId: tp.id, occasion: o, religion, language: cardLang, theme: {}, content: { ...emptyContent, mainDate: "2027-02-14", mainTime: "7:00 PM", venueName: "Hotel Grand Palace, Jaipur" }, functions: [], photos: [] }} />
                </div>
                <div className="name">{lang === "hi" ? tp.nameHi : tp.nameEn}</div>
                <div className="desc">{tp.descEn}</div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
