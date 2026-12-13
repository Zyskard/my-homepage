"use client";

// 링크를 화면 가운데에 작은 팝업 창으로 엽니다.
// 브라우저가 팝업을 막으면 일반 링크처럼 새 탭으로 열립니다.
export function PopupLink({
  href,
  label,
  className,
  children,
}: {
  href: string;
  label: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={className}
      onClick={(event) => {
        const { availWidth, availHeight } = window.screen;
        const width = Math.min(1100, availWidth - 80);
        const height = Math.min(800, availHeight - 80);
        const left = Math.round((availWidth - width) / 2);
        const top = Math.round((availHeight - height) / 2);
        const popup = window.open(
          href,
          "_blank",
          `popup,width=${width},height=${height},left=${left},top=${top}`,
        );
        if (popup) {
          popup.opener = null; // 열린 페이지가 이 페이지를 조작하지 못하게 끊어 둠
          event.preventDefault();
        }
      }}
    >
      {children}
    </a>
  );
}
