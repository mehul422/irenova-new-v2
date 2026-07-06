import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import CommsArray from "@/components/fx/CommsArray";

export const metadata: Metadata = {
  title: "Contact — Mission Control",
  description:
    "Open a channel to Irenova mission control: founder access, engineering deployment, investment and education inquiries.",
};

const CHANNELS = [
  ["FOUNDER ACCESS", "Early access to ARX with direct line to the founding team."],
  ["ENGINEERING", "Deploy ARX in your workflow, integration questions, validation data."],
  ["INVESTMENT", "Deep-tech due diligence, deck requests, mission briefings."],
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        tag="COMMS ARRAY"
        titleLines={["Contact", "Mission Control"]}
        intro="All channels monitored. Expect a response within one orbital day."
      />

      <section className="relative mx-auto grid max-w-7xl gap-16 px-5 py-24 md:grid-cols-[1fr_1.5fr] md:px-8 md:py-32">
        {/* Ground array — the page's signature backdrop */}
        <CommsArray className="absolute -bottom-10 -left-24 hidden h-[440px] w-[440px] opacity-60 lg:block" />

        <Reveal>
          <div className="space-y-8">
            {CHANNELS.map(([title, body]) => (
              <div key={title} className="border-l-2 border-accent pl-6">
                <h2 className="font-mono text-sm tracking-[0.3em] text-accent">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">{body}</p>
              </div>
            ))}
            <div className="hud-frame relative overflow-hidden p-6">
              <div className="scanline" />
              <p className="font-mono text-xs tracking-[0.3em] text-ink-faint uppercase">
                Direct Frequency
              </p>
              <a
                href="mailto:mission-control@irenova.space"
                className="mt-2 block font-mono text-sm text-accent transition-colors hover:text-accent-bright"
              >
                mission-control@irenova.space
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="hud-frame p-7 md:p-10">
            <ContactForm />
          </div>
        </Reveal>
      </section>
    </>
  );
}
