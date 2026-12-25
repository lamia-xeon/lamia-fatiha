export default function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item} className="rounded bg-soft px-3 py-1 text-sm">{item}</li>
      ))}
    </ul>
  );
}
