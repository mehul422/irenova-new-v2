import SectionTag from "@/components/ui/SectionTag";
import Reveal from "@/components/ui/Reveal";
import SplitText from "@/components/ui/SplitText";

interface PageHeroProps {
  tag: string;
  /** Explicit title lines; final word gets the accent period. */
  titleLines: string[];
  intro?: string;
}

/** Standard interior page opening frame with cinematic title reveal. */
export default function PageHero({ tag, titleLines, intro }: PageHeroProps) {
  return (
    <header className="relative overflow-hidden border-b border-line pt-40 pb-20 md:pt-48 md:pb-24">
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(46,232,200,0.07),transparent_60%)]"
      />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <SectionTag>{tag}</SectionTag>
        </Reveal>
        <SplitText
          as="h1"
          lines={titleLines}
          accentDot
          delay={0.15}
          className="title-clamp max-w-4xl text-4xl text-white md:text-7xl"
        />
        {intro && (
          <Reveal delay={0.3}>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-ink-dim md:text-lg">
              {intro}
            </p>
          </Reveal>
        )}
      </div>
    </header>
  );
}
