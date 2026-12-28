/** Top section for inner pages: blueprint grid and soft colour fields behind the content. */
export default function PageHero({ children }: { children: React.ReactNode }) {
  return (
    <section className="relative -mt-16 overflow-hidden pt-16">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-paper absolute inset-0 [mask-image:radial-gradient(ellipse_70%_70%_at_30%_20%,black,transparent)]" />
        <div className="aurora absolute -left-24 -top-32 h-[28rem] w-[28rem] rounded-full bg-signal/15 blur-[110px]" />
        <div className="aurora-slow absolute -right-24 top-0 h-[24rem] w-[24rem] rounded-full bg-agent/15 blur-[110px]" />
      </div>
      <div className="container-page relative pb-16 pt-12 md:pt-16">{children}</div>
    </section>
  );
}
