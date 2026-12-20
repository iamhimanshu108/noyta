"use client";

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { RELIGIONS, type TitleFont } from "@/lib/templates";
import { resolveLook, shade } from "@/lib/themes";
import { BackgroundLayer } from "./Backgrounds";
import { ExtraOrnamentLayer, NEW_PADDING } from "./OrnamentsExtra";
import { isNewOrnament } from "@/lib/templates";
import "./card-extra.css";
import { CARD, CARD_COMMON, cardText, deathLine2, formatDate } from "@/lib/i18n";
import type { CardLang, InviteData } from "@/lib/types";
import { H, ORNAMENT_PADDING, OrnamentLayer, ReligionSymbol, W } from "./Ornaments";

const TITLE_FONTS: Record<TitleFont, string> = {
  script: "var(--font-script), var(--font-yatra), serif",
  serif: "var(--font-serif), var(--font-tiro), serif",
  deva: "var(--font-yatra), var(--font-serif), serif",
  display: "var(--font-serif), var(--font-yatra), serif",
  fun: "var(--font-fun), sans-serif",
};

function Lines({ lang, e, className, style }: { lang: CardLang; e: { en: string; hi: string }; className?: string; style?: CSSProperties }) {
  return (
    <>
      {cardText(lang, e).map((s, i) => (
        <div key={i} className={className} style={style}>
          {s}
        </div>
      ))}
    </>
  );
}

const SAMPLE_NAMES: Record<string, [string, string]> = {
  marriage: ["Priya", "Rahul"],
  reception: ["Priya", "Rahul"],
  birthday: ["Aarav", ""],
  death: ["Shri Ram Prasad Sharma", ""],
};

export default function Card({ data, scale = 1, id, sample = false }: { data: InviteData; scale?: number; id?: string; sample?: boolean }) {
  const look = resolveLook(data.templateId, data.theme);
  const tpl = look.tpl;
  const p = look.palette;
  const orn = tpl.ornament;
  const pad = isNewOrnament(orn) ? NEW_PADDING[orn] : ORNAMENT_PADDING[orn];
  const rel = RELIGIONS[data.religion];
  const occ = CARD[data.occasion];
  const lang = data.language;
  const c = data.content;
  const contentRef = useRef<HTMLDivElement>(null);

  const name1 = c.name1 || (sample ? SAMPLE_NAMES[data.occasion][0] : "");
  const name2 = c.name2 || (sample ? SAMPLE_NAMES[data.occasion][1] : "");
  const age = c.age || (sample && data.occasion === "birthday" ? "1" : "");
  const isCouple = data.occasion === "marriage" || data.occasion === "reception";
  const isDeath = data.occasion === "death";
  const hero = data.photos.find((ph) => ph.role === "hero") ?? data.photos[0];
  const photoLayouts = ["photo", "polaroid", "collage"];
  const showRoundPhoto = tpl.usesPhoto && !photoLayouts.includes(tpl.ornament);
  const primaryLang: "en" | "hi" = lang === "hi" ? "hi" : "en";

  // Shrink text until it fits the card
  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    let f = 1.35;
    el.style.setProperty("--fs", String(f));
    let guard = 0;
    while (el.scrollHeight > el.clientHeight + 1 && f > 0.55 && guard < 20) {
      f -= 0.04;
      el.style.setProperty("--fs", String(f));
      guard++;
    }
  });

  const titleFont = TITLE_FONTS[tpl.font];
  const nameStyle: CSSProperties =
    look.nameStyle === "foil"
      ? { fontFamily: titleFont, color: p.accent, backgroundImage: `linear-gradient(175deg, ${shade(p.accent, 0.55)} 0%, ${p.accent} 38%, ${shade(p.accent, -0.28)} 52%, ${shade(p.accent, 0.35)} 70%, ${p.accent} 100%)`, WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", filter: "drop-shadow(0 1px 0 rgba(0,0,0,0.25))" }
      : look.nameStyle === "shadow"
        ? { fontFamily: titleFont, color: p.accent, textShadow: `0 2px 6px ${p.accent}44, 0 1px 0 rgba(0,0,0,0.12)` }
        : { fontFamily: titleFont, color: p.accent };
  const divider = (
    <svg className="c-div" viewBox="0 0 200 16" width={180} height={14} aria-hidden>
      <path d="M4 8 H78 M122 8 H196" stroke={p.accent} strokeWidth={1} />
      <path d="M100 1 L107 8 L100 15 L93 8 Z" fill={p.accent} />
      <circle cx={84} cy={8} r={2.2} fill={p.accent} />
      <circle cx={116} cy={8} r={2.2} fill={p.accent} />
    </svg>
  );

  const symbolBlock: ReactNode =
    tpl.ornament === "photo" || tpl.ornament === "collage" ? null : (
      <div className="c-top">
        {isDeath ? (
          <>
            {data.religion !== "muslim" && <ReligionSymbol symbol={rel.symbol} color={p.accent} size={46} />}
            <div className="c-bless" style={{ color: p.ink }}>{lang === "en" ? rel.memorialEn : rel.memorialHi}</div>
          </>
        ) : (
          <>
            <ReligionSymbol symbol={rel.symbol} color={p.accent} size={tpl.ornament === "classic" ? 78 : 56} />
            {rel.blessingNative && <div className="c-arabic" style={{ color: p.accent }}>{rel.blessingNative}</div>}
            <div className="c-bless" style={{ color: p.ink }}>{lang === "en" ? rel.blessingEn : rel.blessingHi}</div>
          </>
        )}
      </div>
    );

  const photoBlock: ReactNode = (() => {
    if (tpl.ornament === "photo") {
      return (
        <div className="c-photo-hero" style={{ borderColor: p.accent }}>
          {hero ? <img src={hero.dataUrl} alt="" /> : <div className="c-photo-ph" style={{ background: p.bg2, color: p.accent }}>Photo</div>}
        </div>
      );
    }
    if (tpl.ornament === "polaroid") {
      const ps = data.photos.slice(0, 3);
      return (
        <div className="c-polaroids">
          {(ps.length ? ps : [null, null, null]).map((ph, i) => (
            <div key={i} className="c-pol" style={{ transform: `rotate(${[-6, 4, -2][i]}deg)` }}>
              {ph ? <img src={ph.dataUrl} alt="" /> : <div className="c-photo-ph" style={{ background: p.bg2 }} />}
            </div>
          ))}
        </div>
      );
    }
    if (tpl.ornament === "collage") {
      const ps = data.photos.slice(0, 4);
      return (
        <div className="c-collage">
          {(ps.length ? ps : [null, null, null, null]).map((ph, i) => (
            <div key={i} style={{ borderColor: i % 2 ? p.accent2 : p.accent }}>
              {ph ? <img src={ph.dataUrl} alt="" /> : <div className="c-photo-ph" style={{ background: p.bg2 }} />}
            </div>
          ))}
        </div>
      );
    }
    if (showRoundPhoto && !hero && sample) {
      return (
        <div className={"c-round" + (isDeath ? " c-round-memorial" : "")} style={{ borderColor: p.accent, background: p.bg2, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="60%" viewBox="0 0 100 100"><circle cx="50" cy="36" r="20" fill={p.accent} opacity={0.35} /><path d="M12 98 C 14 66, 86 66, 88 98 Z" fill={p.accent} opacity={0.35} /></svg>
          {(tpl.ornament === "garland" || isDeath) && <div className="c-garland" />}
        </div>
      );
    }
    if (showRoundPhoto && hero) {
      const garland = tpl.ornament === "garland" || isDeath;
      return (
        <div className={"c-round" + (isDeath ? " c-round-memorial" : "")} style={{ borderColor: p.accent }}>
          <img src={hero.dataUrl} alt="" />
          {garland && <div className="c-garland" />}
        </div>
      );
    }
    return null;
  })();

  const dateLine = c.mainDate ? cardText(lang, { en: formatDate(c.mainDate, "en"), hi: formatDate(c.mainDate, "hi") }) : [];

  const fnList = data.functions.filter((f) => f.name).slice(0, 5);

  const style: CSSProperties = {
    width: W,
    height: H,
    background: `radial-gradient(120% 70% at 50% 38%, ${p.bg2} 0%, transparent 70%), linear-gradient(160deg, ${p.bg} 0%, ${p.bg2} 100%)`,
    color: p.ink,
    transform: scale !== 1 ? `scale(${scale})` : undefined,
    transformOrigin: "top left",
  };

  return (
    <div className="card" id={id} style={style}>
      <BackgroundLayer bg={look.background} p={p} />
      {isNewOrnament(orn) ? <ExtraOrnamentLayer ornament={orn} p={p} /> : <OrnamentLayer ornament={orn} p={p} />}
      <div
        ref={contentRef}
        className="c-content"
        style={{ top: pad.top, bottom: pad.bottom, left: pad.side, right: pad.side, fontFamily: lang === "en" ? "var(--font-body)" : "var(--font-deva-body), var(--font-body)" }}
      >
        {symbolBlock}
        {photoBlock}

        <Lines lang={lang} e={occ.heading} className="c-heading" style={{ color: p.accent, fontFamily: data.language === "en" ? titleFont : TITLE_FONTS.deva }} />

        {isCouple && (
          <>
            {lang !== "hi" && <div className="c-line">{occ.line.en}</div>}
            <div className="c-names">
              <div className="c-name" style={nameStyle}>{name1}</div>
              {c.family1 && <div className="c-family">{c.family1}</div>}
              <div className="c-joiner" style={{ color: p.accent }}>{lang === "en" ? occ.joiner.en : occ.joiner.hi}</div>
              <div className="c-name" style={nameStyle}>{name2}</div>
              {c.family2 && <div className="c-family">{c.family2}</div>}
            </div>
            {lang !== "en" && <div className="c-line">{occ.line.hi}</div>}
          </>
        )}

        {data.occasion === "birthday" && (
          <>
            {lang !== "hi" && <div className="c-line">{occ.line.en}</div>}
            <div className="c-name" style={{ ...nameStyle, fontSize: "calc(58px * var(--fs, 1))" }}>{name1}</div>
            {age && (
              <div className="c-age" style={{ background: p.accent, color: p.bg }}>
                {lang === "hi" ? `${age} ${CARD_COMMON.turns.hi}` : `${CARD_COMMON.turns.en} ${age}`}
              </div>
            )}
            {lang !== "en" && <div className="c-line">{occ.line.hi}</div>}
            {c.family1 && <div className="c-family">{c.family1}</div>}
          </>
        )}

        {isDeath && (
          <>
            <Lines lang={lang} e={occ.line} className="c-line" />
            <div className="c-name" style={{ ...nameStyle, fontSize: "calc(38px * var(--fs, 1))" }}>{name1}</div>
            {(c.dob || c.dod) && (
              <div className="c-family">
                {c.dob ? formatDate(c.dob, primaryLang).replace(/^[^,]+, /, "") : ""} {c.dob && c.dod ? " — " : ""} {c.dod ? formatDate(c.dod, primaryLang).replace(/^[^,]+, /, "") : ""}
              </div>
            )}
            <Lines lang={lang} e={deathLine2(data.religion)} className="c-line" />
          </>
        )}

        {c.message && <div className="c-message">{c.message}</div>}

        {(dateLine.length > 0 || c.mainTime || c.venueName) && divider}
        {(dateLine.length > 0 || c.mainTime || c.venueName) && (
          <div className="c-when" style={{ borderColor: `${p.accent}88`, background: `${p.accent}12` }}>
            {isDeath && <Lines lang={lang} e={CARD_COMMON.prayer} className="c-small-label" style={{ color: p.accent }} />}
            {dateLine.map((d, i) => (
              <div key={i} className="c-date">{d}</div>
            ))}
            {c.mainTime && <div className="c-date">{c.mainTime}</div>}
            {c.venueName && <div className="c-venue" style={{ color: p.accent }}>{c.venueName}</div>}
            {c.venueAddress && <div className="c-addr">{c.venueAddress}</div>}
          </div>
        )}

        {fnList.length > 0 && (
          <div className="c-fns">
            <Lines lang={lang === "both" ? "hi" : lang} e={CARD_COMMON.programme} className="c-small-label" style={{ color: p.accent }} />
            {fnList.map((f, i) => (
              <div key={i} className="c-fn">
                <span className="c-fn-name" style={{ color: p.accent }}>{f.name}</span>
                <span>
                  {f.date ? formatDate(f.date, primaryLang).replace(/^[^,]+, /, "") : ""}
                  {f.time ? ` · ${f.time}` : ""}
                  {f.venueName ? ` · ${f.venueName}` : ""}
                </span>
              </div>
            ))}
          </div>
        )}

        {c.hosts && (
          <div className="c-hosts">
            <div className="c-small-label" style={{ color: p.accent }}>{lang === "en" ? occ.hostsLabel.en : occ.hostsLabel.hi}</div>
            <div>{c.hosts}</div>
          </div>
        )}
        {c.rsvp && (
          <div className="c-rsvp">
            {lang === "en" ? CARD_COMMON.rsvp.en : CARD_COMMON.rsvp.hi}: {c.rsvp}
          </div>
        )}
      </div>
    </div>
  );
}
