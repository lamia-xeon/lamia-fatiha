import PhoneFrame from "./PhoneFrame";

export default function ProjectGallery({ title, images }: { title: string; images: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">
      {images.map((src, i) => (
        <li key={src}>
          <a href={src} target="_blank" rel="noreferrer" aria-label={`Open ${title} screenshot ${i + 1}`} className="block transition duration-300 hover:-translate-y-2">
            <PhoneFrame src={src} alt={`${title} screenshot ${i + 1}`} />
          </a>
        </li>
      ))}
    </ul>
  );
}
