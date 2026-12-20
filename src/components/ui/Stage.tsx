import { Phone } from "@/components/ui/Phone";
import { Tilt } from "@/components/ui/Interactive";
import { Preview } from "@/components/ui/Preview";
import type { Project } from "@/content/projects";

export function Stage({ p }: { p: Project }) {
  const screen = p.screens?.[0];
  if (!screen) return null;
  return (
    <div className="app-stage relative isolate overflow-hidden rounded-[32px] border border-white/80 bg-[#e9f4ff] shadow-[0_24px_52px_-32px_rgba(16,79,158,.32)]">
      <div aria-hidden className="absolute -inset-[15%] blur-[40px]"
        style={{background: `radial-gradient(ellipse at 74% 25%, ${p.accent}b0, transparent 48%), radial-gradient(ellipse at 12% 85%, #41c6ff99, transparent 52%), linear-gradient(135deg,#fff,#e4eeff 55%,#c3dcff)`}} />
      <div aria-hidden className="absolute -right-[15%] top-[9%] aspect-square w-[92%] rounded-full border border-white/60 bg-gradient-to-tr from-white/40 to-transparent" />
      <div aria-hidden className="absolute -left-[22%] top-[42%] aspect-square w-[90%] rounded-full border border-white/70 bg-gradient-to-br from-white/35 to-transparent" />
      <Tilt max={3} className="relative grid place-items-center py-[7%]">
        <Phone src={screen.src} alt={screen.alt} sizes="(max-width: 768px) 46vw, 260px" className="relative w-[44%] max-w-[264px]" />
      </Tilt>
      <Preview {...screen} />
    </div>
  );
}
