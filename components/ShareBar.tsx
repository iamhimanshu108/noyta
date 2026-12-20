"use client";

import { useState } from "react";
import { useLang } from "./LangProvider";

export default function ShareBar({ url, text }: { url: string; text: string }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const wa = `https://wa.me/?text=${encodeURIComponent(text + "\n" + url)}`;
  return (
    <div className="sharebar">
      <a className="btn green" href={wa} target="_blank" rel="noopener noreferrer">{t("whatsapp")}</a>
      <button
        className="btn ghost"
        onClick={async () => {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        }}
      >
        {copied ? t("copied") : t("copy")}
      </button>
      <button
        className="btn ghost"
        onClick={() => {
          if (navigator.share) navigator.share({ title: text, url }).catch(() => {});
          else navigator.clipboard.writeText(url);
        }}
      >
        {t("share")}
      </button>
    </div>
  );
}
