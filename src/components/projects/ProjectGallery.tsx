export default function ProjectGallery({ title, images }: { title: string; images: string[] }) {
  return (
    <ul className="flex snap-x gap-4 overflow-x-auto pb-4" tabIndex={0} aria-label={`${title} screenshots`}>
      {images.map((src, i) => (
        <li key={src} className="shrink-0 snap-start">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={`${title} screenshot ${i + 1}`} loading="lazy" className="h-[28rem] w-auto rounded-2xl border border-line" />
        </li>
      ))}
    </ul>
  );
}
