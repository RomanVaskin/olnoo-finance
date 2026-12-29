export type ServiceKind = "credit" | "factoring" | "leasing" | "personal" | "capital" | "assets";

export function ServiceIcon({ kind }: { kind: ServiceKind }) {
  const accent = "var(--accent)";
  return (
    <svg className="service-icon" aria-hidden="true" viewBox="0 0 62 50" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {kind === "credit" && <><path d="m6 22 24 11 24-11M6 30l24 11 24-11M6 38l24 11 24-11" /><path d="m6 16 24-13 24 13-24 13L6 16Z" stroke={accent} /></>}
      {kind === "factoring" && <><path d="M10 24a21 21 0 0 1 36-15l6 7M52 27a21 21 0 0 1-36 15l-6-7" /><path d="m42 16 10 0 0-10M20 35H10v10" stroke={accent} /></>}
      {kind === "leasing" && <><path d="M5 35V9h31v26M36 15h13l9 12v8h-7M21 35h18M10 35H5M44 15v12h14" /><circle cx="15" cy="35" r="6" fill="white" stroke={accent} /><circle cx="45" cy="35" r="6" fill="white" stroke={accent} /></>}
      {kind === "personal" && <><circle cx="30" cy="14" r="11" /><path d="M7 44v-4c0-9 10-14 23-14s23 5 23 14v4" /><path d="M7 44c14 5 32 5 46 0" stroke={accent} /></>}
      {kind === "capital" && <><path d="M30 12v15c0 3 6 6 14 6s14-3 14-6V12M30 20c0 3 6 6 14 6s14-3 14-6" /><ellipse cx="44" cy="11" rx="14" ry="6" stroke={accent} /><path d="M5 29v15c0 3 6 6 14 6s14-3 14-6V29M5 37c0 3 6 6 14 6s14-3 14-6" /><ellipse cx="19" cy="29" rx="14" ry="6" fill="white" /></>}
      {kind === "assets" && <><path d="M6 30h12v17H6zM25 19h12v28H25z" /><path d="M44 4h12v43H44z" stroke={accent} /></>}
    </svg>
  );
}
