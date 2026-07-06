import SectionTag from "@/components/ui/SectionTag";
import Reveal from "@/components/ui/Reveal";
import MagneticButton from "@/components/ui/MagneticButton";
import SplitText from "@/components/ui/SplitText";
import GhostNumeral from "@/components/ui/GhostNumeral";

interface ShowcaseSectionProps {
  index: number;
  tag: string;
  headline: string;
  line: string;
  href: string;
  cta: string;
  children?: React.ReactNode;
}

/**
 * Homepage cinematic section: one headline, one sentence, one Explore.
 * A parallax ghost numeral anchors each frame; alignment alternates.
 */
export default function ShowcaseSection({
  index,
  tag,
  headline,
  line,
  href,
  cta,
  children,
}: ShowcaseSectionProps) {
  const alignRight = index % 2 === 1;

  return (
    <section className="relative flex min-h-[78vh] items-center overflow-hidden py-24">
      <GhostNumeral n={index + 1} alignRight={alignRight} />

      <div className="relative mx-auto w-full max-w-7xl px-5 md:px-8">
        <div className={`max-w-2xl ${alignRight ? "ml-auto text-left md:text-right" : ""}`}>
          <Reveal>
            <div className={alignRight ? "md:flex md:justify-end" : ""}>
              <SectionTag>{tag}</SectionTag>
            </div>
          </Reveal>
          <SplitText
            as="h2"
            lines={[headline]}
            className="title-clamp text-4xl text-white md:text-6xl"
          />
          <Reveal delay={0.16}>
            <p className="mt-6 text-base leading-relaxed text-ink-dim md:text-lg">{line}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-9">
              <MagneticButton href={href} variant="outline">
                {cta}
                <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 fill-none stroke-current stroke-[1.5]">
                  <path d="M3 10h13M11 4l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </MagneticButton>
            </div>
          </Reveal>
        </div>

        {children && <div className="mt-16">{children}</div>}
      </div>
    </section>
  );
}
