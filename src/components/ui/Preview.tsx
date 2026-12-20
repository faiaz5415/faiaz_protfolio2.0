"use client";

import { useRef } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";

export function Preview({ src, alt }: { src: string; alt: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return <>
    <button type="button" aria-label={"Enlarge " + alt} onClick={() => dialog.current?.showModal()}
      className="absolute right-3 bottom-3 z-10 grid size-11 cursor-zoom-in place-items-center rounded-full border border-white bg-white/90 text-blue-800 shadow-sm transition-transform hover:scale-105">
      <Expand size={18} />
    </button>
    <dialog ref={dialog} aria-label={alt} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      className="fixed inset-0 m-auto max-h-[96dvh] max-w-[96vw] overflow-auto rounded-2xl bg-white p-2 backdrop:bg-slate-950/60 backdrop:backdrop-blur-md">
      <Image src={src} alt={alt} width={1400} height={1000} loading="lazy" className="block h-auto max-h-[88dvh] w-auto max-w-[90vw] object-contain" />
      <button type="button" aria-label="Close preview" onClick={() => dialog.current?.close()} className="fixed top-3 right-3 grid size-11 place-items-center rounded-full bg-white text-slate-900 shadow-lg"><X /></button>
    </dialog>
  </>;
}
