import Image from "next/image";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <a className={`brand${compact ? " brand--compact" : ""}`} href="#top" aria-label="OLNOO Finance — главная">
      <Image src="/brand/olnoo-logo.svg" width={588} height={100} alt="" unoptimized />
      <span>Finance</span>
    </a>
  );
}
