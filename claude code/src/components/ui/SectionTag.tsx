export default function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-5 flex items-center gap-3 font-mono text-xs tracking-[0.4em] text-accent uppercase">
      <span aria-hidden className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-accent" />
      {children}
    </p>
  );
}
