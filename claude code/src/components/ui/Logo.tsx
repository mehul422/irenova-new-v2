import Link from "next/link";
import { SITE } from "@/lib/site";

/**
 * The Irenova identity block — wordmark, cyan block-dot and motto.
 * PRESERVED EXACTLY per brand requirements. Do not restyle.
 */
export default function Logo({ withMotto = false }: { withMotto?: boolean }) {
  return (
    <Link href="/" aria-label="Irenova — home" className="group inline-block">
      <span className="title-clamp text-2xl tracking-tight text-white md:text-3xl">
        IRENOVA
        <span className="ml-0.5 inline-block h-[0.55em] w-[0.55em] translate-y-[0.02em] bg-accent align-baseline" />
      </span>
      {withMotto && (
        <span className="mt-2 block font-mono text-[10px] tracking-[0.45em] text-accent md:text-xs">
          {SITE.motto}
        </span>
      )}
    </Link>
  );
}
