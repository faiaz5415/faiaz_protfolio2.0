"use client";

import { useEffect, useRef } from "react";

export function FlutterCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cursor = ref.current!;
    const root = document.documentElement;
    const media = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const hide = () => root.removeAttribute("data-flutter-cursor");
    const move = (e: PointerEvent) => {
      const target = e.target;
      if (!media.matches || e.pointerType !== "mouse" || !(target instanceof Element) ||
          target.closest("input,textarea,select,[contenteditable],dialog,iframe") ||
          e.clientX >= root.clientWidth || e.clientY >= root.clientHeight) {
        hide();
        return;
      }
      cursor.style.transform = "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
      cursor.toggleAttribute("data-hover", !!target.closest("a,button,[role=button],label"));
      if (!root.hasAttribute("data-flutter-cursor")) root.setAttribute("data-flutter-cursor", "");
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", move);
    root.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    media.addEventListener("change", hide);
    return () => {
      hide();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", move);
      root.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      media.removeEventListener("change", hide);
    };
  }, []);
  return (
    <div ref={ref} className="flutter-cursor" aria-hidden="true">
      <svg viewBox="0 0 28 28" width="26" height="26">
        <path fill="var(--accent)" d="M2 15 15 2h9L6.5 19.5z" />
        <path fill="var(--accent-2)" d="M8 21 16 13h9L12.5 25.5z" />
        <path fill="var(--accent)" d="m8 21 4.5-4.5 9 9h-9z" />
        <path fill="#000" opacity=".24" d="m8 21 4.5-4.5L17 21l-4.5 4.5z" />
      </svg>
    </div>
  );
}
