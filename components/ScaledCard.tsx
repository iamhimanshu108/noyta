"use client";

import { useEffect, useRef, useState } from "react";
import Card from "./Card";
import type { InviteData } from "@/lib/types";

/** Card that scales to the width of its parent. */
export default function ScaledCard({ data, sample }: { data: InviteData; sample?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    setW(el.clientWidth);
    return () => ro.disconnect();
  }, []);
  const s = w ? w / 540 : 0;
  return (
    <div ref={ref} style={{ width: "100%", height: s ? 960 * s : undefined, aspectRatio: s ? undefined : "9 / 16", overflow: "hidden", position: "relative" }}>
      {s > 0 && <Card data={data} scale={s} sample={sample} />}
    </div>
  );
}
