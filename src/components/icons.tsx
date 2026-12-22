export type IconName =
  | "github"
  | "x"
  | "linkedin"
  | "leetcode"
  | "email"
  | "contact"
  | "resume"
  | "code"
  | "trophy"
  | "arrow";
export function Icon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "github" && (
        <path
          fill="currentColor"
          stroke="none"
          d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.87c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.92.83.09-.65.35-1.08.64-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.76c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
        />
      )}
      {name === "x" && (
        <path
          fill="currentColor"
          stroke="none"
          d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.4L5.5 22H2.4l7.9-9L.7 2h6.5l4.5 6.8L18.9 2ZM17.9 20h1.7L6.2 3.9H4.4L17.9 20Z"
        />
      )}
      {name === "linkedin" && (
        <path
          d="M4 9v11M4 4v.1M10 20V9m0 5c0-6 10-6 10 0v6"
          strokeWidth="3.5"
        />
      )}
      {name === "leetcode" && (
        <path
          d="m16 3-9 9a4 4 0 0 0 0 6l3 3a4 4 0 0 0 6 0M6 13l4-4a4 4 0 0 1 6 0l2 2M11 16h10"
          strokeWidth="2.5"
        />
      )}
      {name === "email" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      )}
      {name === "contact" && (
        <path d="M21 11.5a9 9 0 0 1-13 8L3 21l1.5-5A9 9 0 1 1 21 11.5Z" />
      )}
      {name === "resume" && (
        <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Zm0 0v6h6M8 13h8M8 17h6" />
      )}
      {name === "code" && <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" />}
      {name === "trophy" && (
        <path d="M8 3h8v8a4 4 0 0 1-8 0ZM8 5H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4M12 15v5m-4 1h8" />
      )}
      {name === "arrow" && <path d="M5 19 19 5M5 5h14v14" />}
    </svg>
  );
}
export function Sticker({ name }: { name: IconName }) {
  const shape =
    "M17 6C24 4 31 7 36 5C45 5 53 7 57 13C61 20 59 26 60 33C61 42 60 49 54 54C48 60 40 59 32 59L17 58C9 58 5 53 5 44L4 28C4 20 8 9 17 6Z";
  return (
    <span className={`sticker sticker-${name}`}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path
          d={shape}
          fill="var(--sticker)"
          stroke="#fff4d7"
          strokeWidth="5"
        />
        <path d={shape} fill="none" stroke="#131313" strokeWidth="2.5" />
        <path
          d="M8 43C14 54 28 53 42 54C51 54 57 49 59 43"
          fill="none"
          stroke="#111"
          strokeOpacity=".18"
          strokeWidth="4"
        />
        <path
          d="M12 22C14 14 18 12 24 10M10 30v5M52 46l-9 7M54 16l2 7"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <Icon name={name} className="sticker-mark" />
    </span>
  );
}
