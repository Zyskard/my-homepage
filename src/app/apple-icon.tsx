// 아이폰 홈 화면에 추가할 때 쓰이는 아이콘 (iOS가 모서리를 알아서 둥글게 깎음)
import { ImageResponse } from "next/og";
import { Mark } from "./icon";
import { loadNotoSansKr } from "./og-font";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new ImageResponse(<Mark fontSize={120} radius={0} />, {
    ...size,
    fonts: [{ name: "Noto Sans KR", data: await loadNotoSansKr("손", 700), weight: 700 }],
  });
}
