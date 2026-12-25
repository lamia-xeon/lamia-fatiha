"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

/** One bullet list that starts short. The button always sits below the last visible point. */
export default function ExpandableList({ items, shown }: { items: string[]; shown: number }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const button = useRef<HTMLButtonElement>(null);
  const toggled = useRef(false);

  // Closing pulls the button up the page, so bring it back if it left the screen.
  useEffect(() => {
    if (toggled.current && !open) button.current?.scrollIntoView({ block: "nearest" });
  }, [open]);

  return (
    <>
      <ul id={id} className="list-disc space-y-2 pl-5 marker:text-accent">
        {items.map((item, i) => <li key={item} hidden={!open && i >= shown}>{item}</li>)}
      </ul>
      {items.length > shown && (
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => { toggled.current = true; setOpen(!open); }}
          className="mt-3 inline-flex scroll-my-28 cursor-pointer items-center gap-2 py-2 text-sm font-semibold text-accent"
        >
          {open ? "Show less" : "Show more"}
          <ChevronDown className={`size-4 transition ${open ? "rotate-180" : ""}`} aria-hidden />
        </button>
      )}
    </>
  );
}
