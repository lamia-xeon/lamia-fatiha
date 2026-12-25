"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import PhoneFrame from "./PhoneFrame";

const round = "grid size-11 cursor-pointer place-items-center rounded-md transition disabled:cursor-default disabled:opacity-35";

export default function ProjectGallery({ title, images }: { title: string; images: string[] }) {
  const strip = useRef<HTMLUListElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState(0);
  const [ends, setEnds] = useState({ start: true, end: false });

  const measure = () => {
    const el = strip.current;
    if (el) setEnds({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => {
      window.removeEventListener("resize", measure);
      document.documentElement.style.overflow = "";
    };
  }, []);

  const slide = (way: 1 | -1) => strip.current?.scrollBy({ left: way * strip.current.clientWidth * 0.8, behavior: "smooth" });
  const step = (way: 1 | -1) => setCurrent((i) => (i + way + images.length) % images.length);
  const open = (i: number) => {
    setCurrent(i);
    viewer.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };

  return (
    <section aria-labelledby="screenshots-heading" className="py-16">
      <div className="mb-8 flex items-end justify-between gap-6">
        <div>
          <h2 id="screenshots-heading" className="font-display text-4xl font-bold tracking-tighter sm:text-5xl">Screenshots</h2>
          <p className="mt-2 text-sm text-muted">{images.length} screens. Select one to see it larger.</p>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" aria-label="Scroll screenshots back" disabled={ends.start} onClick={() => slide(-1)} className={`${round} bg-soft`}><ChevronLeft className="size-5" aria-hidden /></button>
          <button type="button" aria-label="Scroll screenshots forward" disabled={ends.end} onClick={() => slide(1)} className={`${round} bg-soft`}><ChevronRight className="size-5" aria-hidden /></button>
        </div>
      </div>

      <ul ref={strip} onScroll={measure} className="strip -mx-5 flex snap-x gap-4 overflow-x-auto scroll-px-5 px-5 pb-6 pt-3 sm:mx-0 sm:scroll-px-1 sm:gap-6 sm:px-1">
        {images.map((src, i) => (
          <li key={src} className="w-40 shrink-0 snap-start sm:w-52">
            <button type="button" onClick={() => open(i)} aria-label={`View ${title} screenshot ${i + 1} larger`} className="block w-full cursor-pointer rounded-[13%/6%] transition duration-300 hover:-translate-y-2">
              <PhoneFrame src={src} alt="" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={viewer}
        aria-label={`${title} screenshots`}
        onClose={() => { document.documentElement.style.overflow = ""; }}
        onClick={(e) => { if (e.target === e.currentTarget) viewer.current?.close(); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-auto bg-transparent text-white backdrop:bg-[#060b12]/85"
      >
        <div className="flex flex-col items-center gap-4 p-1">
          <div className="w-[min(78vw,36vh)]">
            <PhoneFrame src={images[current]} alt={`${title} screenshot ${current + 1}`} eager />
          </div>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Previous screenshot" onClick={() => step(-1)} className={`${round} bg-white/10 hover:bg-white/20`}><ChevronLeft className="size-5" aria-hidden /></button>
            <p aria-live="polite" className="w-20 text-center text-sm tabular-nums">{current + 1} of {images.length}</p>
            <button type="button" aria-label="Next screenshot" onClick={() => step(1)} className={`${round} bg-white/10 hover:bg-white/20`}><ChevronRight className="size-5" aria-hidden /></button>
            <button type="button" aria-label="Close" onClick={() => viewer.current?.close()} className={`${round} ml-3 bg-white/10 hover:bg-white/20`}><X className="size-5" aria-hidden /></button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
