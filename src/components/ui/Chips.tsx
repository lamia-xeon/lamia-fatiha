import NamedIcon from "./NamedIcon";

export default function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="inline-flex items-center gap-2 rounded bg-soft px-3 py-1 text-sm">
          <NamedIcon name={item} className="size-3.5 text-accent" /> {item}
        </li>
      ))}
    </ul>
  );
}
