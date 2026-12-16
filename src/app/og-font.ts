// 공유 미리보기·아이콘 이미지에 한글을 그리기 위한 폰트 로더.
// 이미지에 들어가는 글자만 골라 Google Fonts에서 받아옵니다(빌드할 때 한 번).
export async function loadNotoSansKr(text: string, weight: 400 | 700) {
  "use cache";
  const url = `https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url)).text();
  const fontUrl = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
  if (!fontUrl) throw new Error("Noto Sans KR 폰트를 불러오지 못했습니다.");
  return (await fetch(fontUrl)).arrayBuffer();
}
