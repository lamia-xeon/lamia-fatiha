import Link from "next/link";

const styles = {
  primary: "bg-accent text-on-accent hover:opacity-85",
  secondary: "bg-soft hover:opacity-80",
};

export default function Button({ href, variant = "primary", children }: { href: string; variant?: keyof typeof styles; children: React.ReactNode }) {
  const className = `inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition ${styles[variant]}`;
  return /^(https?:|mailto:|tel:)/.test(href) ? (
    <a href={href} className={className}>{children}</a>
  ) : (
    <Link href={href} className={className}>{children}</Link>
  );
}
