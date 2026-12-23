import Link from "next/link";

const styles = {
  primary: "bg-accent text-on-accent border-accent hover:opacity-90",
  secondary: "border-line bg-surface hover:border-accent",
};

export default function Button({ href, variant = "primary", children }: { href: string; variant?: keyof typeof styles; children: React.ReactNode }) {
  const className = `inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition hover:-translate-y-0.5 ${styles[variant]}`;
  return /^(https?:|mailto:|tel:)/.test(href) ? (
    <a href={href} className={className}>{children}</a>
  ) : (
    <Link href={href} className={className}>{children}</Link>
  );
}
