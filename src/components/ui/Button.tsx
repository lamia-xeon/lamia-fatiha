import Link from "next/link";

const styles = {
  primary: "bg-accent text-on-accent hover:opacity-85",
  secondary: "bg-soft hover:opacity-80",
};

type Props = {
  href: string;
  variant?: keyof typeof styles;
  /** Downloads a file from the public folder instead of opening a page. */
  download?: boolean;
  children: React.ReactNode;
};

export default function Button({ href, variant = "primary", download = false, children }: Props) {
  const className = `inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-semibold transition ${styles[variant]}`;
  if (download) {
    return <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${href}`} download className={className}>{children}</a>;
  }
  return /^(https?:|mailto:|tel:)/.test(href) ? (
    <a href={href} className={className}>{children}</a>
  ) : (
    <Link href={href} className={className}>{children}</Link>
  );
}
