// 카톡·문자·SNS에 링크를 공유할 때 보이는 미리보기 이미지 (1200×630)
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { loadNotoSansKr } from "./og-font";
import { identities, profile } from "./profile";

export const alt = `${profile.name} · ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const accents = ["#6366f1", "#f43f5e", "#14b8a6", "#f59e0b"];

async function loadPhoto() {
  "use cache";
  const photo = await readFile(join(process.cwd(), "public/profile.png"));
  return `data:image/png;base64,${photo.toString("base64")}`;
}

export default async function Image() {
  const photoSrc = await loadPhoto();

  const bold = [profile.name, profile.nameEn.toUpperCase(), ...identities.map((i) => i.label)].join("");
  const regular = [profile.role, profile.tagline, "ddokbaro.co.kr"].join("");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 90px",
          gap: 70,
          background: "linear-gradient(135deg, #f0f9ff 0%, #fff7ed 50%, #ecfdf5 100%)",
          fontFamily: "Noto Sans KR",
          color: "#171717",
        }}
      >
        <div
          style={{
            display: "flex",
            padding: 8,
            borderRadius: 9999,
            background: "linear-gradient(135deg, #38bdf8, #fb923c, #34d399)",
          }}
        >
          <img
            src={photoSrc}
            width={320}
            height={320}
            alt=""
            style={{ borderRadius: 9999, border: "8px solid white", objectFit: "cover" }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: 6, color: "#737373" }}>
            {profile.nameEn.toUpperCase()}
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginTop: 8 }}>
            <span style={{ fontSize: 88, fontWeight: 700 }}>{profile.name}</span>
            <span style={{ fontSize: 34, color: "#525252" }}>{profile.role}</span>
          </div>
          <div style={{ fontSize: 30, marginTop: 20, color: "#404040", wordBreak: "keep-all" }}>{profile.tagline}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 40 }}>
            {identities.map((item, i) => (
              <div
                key={item.label}
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  padding: "6px 18px",
                  borderRadius: 9999,
                  color: "white",
                  background: accents[i % accents.length],
                }}
              >
                {item.label}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 24, marginTop: 36, color: "#a3a3a3" }}>ddokbaro.co.kr</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Noto Sans KR", data: await loadNotoSansKr(bold, 700), weight: 700 },
        { name: "Noto Sans KR", data: await loadNotoSansKr(regular, 400), weight: 400 },
      ],
    },
  );
}
