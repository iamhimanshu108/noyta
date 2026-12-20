"use client";

import { useState } from "react";
import Card from "./Card";
import DetailsSheet from "./DetailsSheet";
import { useLang } from "./LangProvider";
import type { InviteData } from "@/lib/types";

async function nodeToPng(id: string) {
  const { toPng } = await import("html-to-image");
  const node = document.getElementById(id);
  if (!node) throw new Error("missing node");
  await document.fonts.ready;
  // first call warms up fonts/images (html-to-image quirk on Safari)
  await toPng(node, { pixelRatio: 1, cacheBust: true }).catch(() => null);
  return toPng(node, { pixelRatio: 2, cacheBust: true });
}

function download(url: string, name: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function photoAspect(src: string): Promise<number> {
  return new Promise((res) => {
    const im = new Image();
    im.onload = () => res(im.width / im.height || 1);
    im.onerror = () => res(1);
    im.src = src;
  });
}

export default function ExportTools({ data, fileBase }: { data: InviteData; fileBase: string }) {
  const { t } = useLang();
  const [busy, setBusy] = useState<"" | "png" | "pdf">("");

  const png = async () => {
    setBusy("png");
    try {
      download(await nodeToPng("export-card"), `${fileBase}.png`);
    } finally {
      setBusy("");
    }
  };

  const pdf = async () => {
    setBusy("pdf");
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ unit: "pt", format: [540, 960], orientation: "portrait" });
      doc.addImage(await nodeToPng("export-card"), "PNG", 0, 0, 540, 960);
      const hasDetails = data.functions.some((f) => f.name) || data.content.venueName;
      if (hasDetails) {
        doc.addPage([540, 960], "portrait");
        doc.addImage(await nodeToPng("export-details"), "PNG", 0, 0, 540, 960);
      }
      // gallery pages: 2 photos per page
      for (let i = 0; i < data.photos.length; i += 2) {
        doc.addPage([540, 960], "portrait");
        doc.setFillColor(255, 246, 230);
        doc.rect(0, 0, 540, 960, "F");
        for (let k = 0; k < 2 && i + k < data.photos.length; k++) {
          const src = data.photos[i + k].dataUrl;
          const ar = await photoAspect(src);
          const boxW = 480, boxH = 430;
          let w = boxW, h = boxW / ar;
          if (h > boxH) { h = boxH; w = boxH * ar; }
          const fmt = src.startsWith("data:image/png") ? "PNG" : "JPEG";
          doc.addImage(src, fmt, (540 - w) / 2, 30 + k * 460 + (boxH - h) / 2, w, h);
        }
      }
      doc.save(`${fileBase}.pdf`);
    } finally {
      setBusy("");
    }
  };

  return (
    <>
      <div className="sharebar">
        <button className="btn gold" onClick={png} disabled={!!busy}>{busy === "png" ? t("preparing") : "⬇ " + t("downloadImage")}</button>
        <button className="btn gold" onClick={pdf} disabled={!!busy}>{busy === "pdf" ? t("preparing") : "⬇ " + t("downloadPdf")}</button>
      </div>
      <div style={{ position: "fixed", left: -20000, top: 0, pointerEvents: "none" }} aria-hidden>
        <Card data={data} id="export-card" />
        <DetailsSheet data={data} id="export-details" />
      </div>
    </>
  );
}
