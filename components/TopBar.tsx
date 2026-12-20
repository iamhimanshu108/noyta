"use client";

import Link from "next/link";
import { useLang } from "./LangProvider";

export default function TopBar() {
  const { lang, setLang } = useLang();
  return (
    <header className="topbar">
      <Link href="/" className="brand">
        <img src="/favicon.svg" alt="" />
        <span>
          <b>Nyota</b>
          <small>न्योता</small>
        </span>
      </Link>
      <div className="lang-switch" role="group" aria-label="Language">
        <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>English</button>
        <button className={lang === "hi" ? "on" : ""} onClick={() => setLang("hi")}>हिंदी</button>
      </div>
    </header>
  );
}
