import { ImageResponse } from "next/og";

export const alt = "Nyota - Invite your beloved ones";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", alignItems: "center", justifyContent: "center", background: "#FFF6E6", gap: 60 }}>
        <div style={{ width: 300, height: 300, borderRadius: 70, background: "#7A1631", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="220" height="220" viewBox="0 0 512 512">
            <path d="M146 430 V262 C146 200 196 170 226 140 C242 124 252 108 256 86 C260 108 270 124 286 140 C316 170 366 200 366 262 V430 Z" fill="none" stroke="#E0A526" strokeWidth="16" strokeLinejoin="round" />
            <circle cx="256" cy="66" r="10" fill="#E0A526" />
            <path d="M256 268 C236 244 200 250 200 278 C200 302 232 318 256 338 C280 318 312 302 312 278 C312 250 276 244 256 268 Z" fill="#F28C28" />
            <rect x="180" y="300" width="152" height="104" rx="10" fill="#FFF6E6" />
            <path d="M180 306 L256 360 L332 306" fill="none" stroke="#7A1631" strokeWidth="8" />
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 130, color: "#7A1631", fontWeight: 700 }}>Nyota</div>
          <div style={{ fontSize: 34, color: "#9a4a5c", letterSpacing: 6 }}>INVITE YOUR BELOVED ONES</div>
          <div style={{ fontSize: 28, color: "#7d6a60", marginTop: 20 }}>Wedding · Reception · Birthday · Shraddhanjali</div>
        </div>
      </div>
    ),
    size
  );
}
