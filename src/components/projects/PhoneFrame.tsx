// A phone mockup around one screenshot (720×1600). Children replace the image when there is none.
export default function PhoneFrame({ src, alt, eager, children }: { src?: string; alt?: string; eager?: boolean; children?: React.ReactNode }) {
  return (
    <span className="block rounded-[13%/6%] bg-[#060b12] p-[3.5%] ring-1 ring-white/15">
      <span className="relative block aspect-[9/20] overflow-hidden rounded-[11%/5%] bg-gradient-to-b from-[#24456a] to-[#0f1c2b] text-[#f2f6fb]">
        <span aria-hidden className="absolute left-1/2 top-[0.8%] z-10 h-[2.6%] w-[28%] -translate-x-1/2 rounded-full bg-[#060b12]" />
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} className="h-full w-full object-cover object-top" />
        ) : (
          children
        )}
      </span>
    </span>
  );
}
