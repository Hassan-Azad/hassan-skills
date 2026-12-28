// A slow, pausable strip of technologies. The list is rendered twice for a seamless loop;
// the copy is hidden from assistive tech so each item is announced once.
export default function Marquee({ items }: { items: string[] }) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-3 pr-3">
      {items.map((i) => (
        <li
          key={i}
          className="whitespace-nowrap rounded-full border border-line bg-panel px-4 py-2 text-sm font-medium text-mute shadow-card"
        >
          {i}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-wrap relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <div className="marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
