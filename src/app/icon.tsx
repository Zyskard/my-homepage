// 브라우저 탭 아이콘 (favicon)
import { ImageResponse } from "next/og";
import { loadNotoSansKr } from "./og-font";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  return new ImageResponse(<Mark fontSize={44} radius={14} />, {
    ...size,
    fonts: [{ name: "Noto Sans KR", data: await loadNotoSansKr("손", 700), weight: 700 }],
  });
}

export function Mark({ fontSize, radius }: { fontSize: number; radius: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: radius,
        background: "linear-gradient(135deg, #0ea5e9, #f97316 55%, #10b981)",
        color: "white",
        fontSize,
        fontWeight: 700,
        fontFamily: "Noto Sans KR",
      }}
    >
      손
    </div>
  );
}
