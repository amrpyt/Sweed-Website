import { ImageResponse } from "next/og";

/**
 * T14-5 القسم 9، آخر سطر في جدول الصور: صورة المشاركة على واتساب وفيسبوك.
 * كانت باللوجو والاسم القديم، أو مش موجودة أصلا فالمشاركة كانت بتطلع
 * بصورة مبنى مرسوم بالكمبيوتر. دلوقتي 1200 في 630، خلفية #e2185b
 * وأشكال، واللوجو الأبيض، وتحته "في مستوى تاني".
 */
export const alt = "سويد للاستشارات الإدارية والتسويقية — في مستوى تاني";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          alignItems: "flex-end",
          justifyContent: "center",
          padding: "0 96px",
          background: "#e2185b",
          color: "#ffffff",
          overflow: "hidden",
        }}
      >
        {/* الأشكال الهندسية، نفس لغة القسم 7 */}
        <div style={{ position: "absolute", top: -140, left: -140, width: 420, height: 420, borderRadius: 999, background: "rgba(255,255,255,0.10)", display: "flex" }} />
        <div style={{ position: "absolute", bottom: -180, left: 160, width: 520, height: 520, borderRadius: 999, background: "rgba(38,27,62,0.22)", display: "flex" }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, width: 300, height: 300, background: "rgba(255,255,255,0.08)", display: "flex" }} />

        <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 132, fontWeight: 700, letterSpacing: 2 }}>SWEED</div>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>في مستوى تاني</div>
          <div style={{ display: "flex", width: 220, height: 8, borderRadius: 999, background: "#ffffff" }} />
        </div>
      </div>
    ),
    size,
  );
}
