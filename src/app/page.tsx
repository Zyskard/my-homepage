import Image from "next/image";
import profilePhoto from "../../public/profile.png";
import { PopupLink } from "./popup-link";
import { identities, naverMap, profile } from "./profile";

export default function Home() {
  return (
    <main className="flex-1 break-keep">
      {/* Hero */}
      <section className="mx-auto flex max-w-5xl flex-col items-center px-6 pt-24 pb-16 text-center sm:pt-32">
        <div className="mb-8 rounded-full bg-gradient-to-br from-sky-400 via-orange-400 to-emerald-400 p-1 shadow-lg">
          <Image
            src={profilePhoto}
            alt={`${profile.name} 프로필 사진`}
            width={160}
            height={160}
            preload
            placeholder="blur"
            className="h-36 w-36 rounded-full border-4 border-white object-cover sm:h-40 sm:w-40 dark:border-neutral-900"
          />
        </div>
        <p className="mb-3 text-sm font-medium tracking-[0.2em] text-neutral-500 uppercase">
          {profile.nameEn}
        </p>
        <h1>
          <span className="text-5xl font-bold tracking-tight sm:text-6xl">
            {profile.name}
          </span>
          <span className="mt-2 block text-lg font-medium text-neutral-500 sm:text-xl dark:text-neutral-400">
            {profile.role}
          </span>
        </h1>
        <p className="mt-6 text-xl text-neutral-700 sm:text-2xl dark:text-neutral-300">
          {profile.tagline}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {identities.map((item) => (
            <span
              key={item.label}
              className="rounded-full border border-neutral-200 px-4 py-1.5 text-sm text-neutral-700 dark:border-neutral-800 dark:text-neutral-300"
            >
              {item.emoji} {item.label}
            </span>
          ))}
        </div>
      </section>

      {/* Identities */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {identities.map((item) => (
            <article
              key={item.label}
              className="group relative overflow-hidden rounded-3xl border border-neutral-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl dark:border-neutral-800 dark:bg-neutral-900 lg:p-6"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${item.accent}`}
              />
              <div className="text-4xl">{item.emoji}</div>
              <p
                className={`mt-6 bg-gradient-to-r ${item.accent} bg-clip-text text-sm font-semibold tracking-wide text-transparent uppercase`}
              >
                {item.label}
              </p>
              <h2 className="mt-2 text-xl lg:text-lg leading-snug font-bold text-balance">
                {item.title}
              </h2>
              <p className="mt-4 leading-relaxed text-pretty text-neutral-600 dark:text-neutral-400">
                {item.body}
              </p>
              {item.records && (
                <div className="mt-6 border-t border-neutral-100 pt-4 dark:border-neutral-800">
                  <p className="mb-3 text-xs font-semibold tracking-wide text-neutral-400 uppercase">
                    🏅 Personal Best
                  </p>
                  <dl className="space-y-2.5">
                    {item.records.map((record) => (
                      <div
                        key={record.distance}
                        className="grid grid-cols-[3.25rem_1fr] items-baseline gap-x-3"
                      >
                        <dt className="text-xs font-semibold text-orange-600 dark:text-orange-400">
                          {record.distance}
                        </dt>
                        <dd>
                          <span className="text-base font-bold tabular-nums">
                            {record.time}
                          </span>
                          <span className="mt-0.5 block text-xs text-neutral-500">
                            {record.race}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              {item.properties?.map((property) => (
                <div
                  key={property.name}
                  className="mt-6 border-t border-neutral-100 pt-4 dark:border-neutral-800"
                >
                  <p className="mb-1 text-xs font-semibold tracking-wide text-neutral-400 uppercase">
                    📍 {property.name}
                  </p>
                  <PopupLink
                    href={naverMap(property.address)}
                    label={`${property.address} 네이버지도에서 보기 (새 창)`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 hover:underline dark:text-amber-400"
                  >
                    <NaverMark />
                    {property.address}
                  </PopupLink>
                  <ul className="mt-3 space-y-2">
                    {property.floors.map((floor) => (
                      <li
                        key={floor.floor}
                        className="flex items-center gap-2.5 rounded-xl border border-neutral-100 px-3 py-2 dark:border-neutral-800"
                      >
                        <span className="w-5 text-xs font-bold text-amber-600 tabular-nums dark:text-amber-400">
                          {floor.floor}
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col">
                          <span className="text-sm font-bold">{floor.name}</span>
                          <a
                            href={`https://www.instagram.com/${floor.instagram}/`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${floor.name} 인스타그램 @${floor.instagram} (새 탭)`}
                            className="flex items-center gap-1 truncate text-xs text-pink-600 hover:underline dark:text-pink-400"
                          >
                            <InstagramGlyph />@{floor.instagram}
                          </a>
                        </span>
                        <PopupLink
                          href={naverMap(floor.mapQuery)}
                          label={`${floor.name} 네이버지도에서 보기 (새 창)`}
                          className="shrink-0 rounded-md p-1 transition hover:bg-[#03c75a]/10"
                        >
                          <NaverMark />
                        </PopupLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {item.highlight && (
              <ul className="mt-6 space-y-1 border-t border-neutral-100 pt-4 text-sm font-medium text-neutral-500 dark:border-neutral-800">
                {item.highlight.split(" · ").map((line) => (
                  <li key={line} className="text-pretty">{line}</li>
                ))}
              </ul>
              )}
              {item.link && (
                <>
                  <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                    <span className="font-semibold text-emerald-600 group-hover:underline dark:text-emerald-400">
                      {item.link.label} ↗
                    </span>
                    <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-800">
                      <span className="italic opacity-70">feat.</span>{" "}
                      <span className="font-semibold">{item.link.source}</span>
                    </span>
                  </p>
                  {/* 카드 전체를 덮는 투명 링크: 카드 어디를 눌러도 팝업이 열림 */}
                  <PopupLink
                    href={item.link.href}
                    label={`${item.link.label} (새 창)`}
                    className="absolute inset-0 z-10 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                  >
                    <span className="sr-only">{item.link.label}</span>
                  </PopupLink>
                </>
              )}
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-neutral-200 py-10 text-center text-sm text-neutral-500 dark:border-neutral-800">
        © {profile.name} · Heal · Run · Travel
      </footer>
    </main>
  );
}

// 네이버지도로 연결됨을 나타내는 작은 초록 N 마크
function NaverMark() {
  return (
    <span
      aria-hidden
      className="flex h-4 w-4 items-center justify-center rounded-[4px] bg-[#03c75a] text-[10px] leading-none font-black text-white"
    >
      N
    </span>
  );
}

// 인스타그램 계정임을 나타내는 카메라 모양 아이콘
function InstagramGlyph() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={2}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
