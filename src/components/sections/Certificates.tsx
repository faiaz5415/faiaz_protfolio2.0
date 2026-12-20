import Image from "next/image";
import { Reveal, SectionHead } from "@/components/ui/Reveal";
import { Preview } from "@/components/ui/Preview";

const certificates = [
  ["mobile", "Mobile App Development", "ICT Division · Bangladesh Computer Council", "23 Apr 2025"],
  ["flutter-ostad", "App Development with Flutter", "Ostad", ""],
  ["flutter-udemy", "Flutter & Dart – The Complete Guide", "Udemy", "4 Sep 2026"],
  ["flutter-tda", "Google Flutter & Dart", "The Digital Adda", "18 Jun 2026"],
  ["aso", "Mobile App Marketing 2026 ASO, Advertising & Monetization", "Udemy", "4 Sep 2026"],
];

export function Certificates() {
  return (
    <section id="certificates" className="container-page py-20 md:py-28">
      <SectionHead index="07" label="Certificates" lines={["Mobile development", <span key="cert" className="text-shine">certificates.</span>]} />
      <div className="grid gap-6 md:grid-cols-6">
        {certificates.map(([id, name, issuer, date], i) => (
          <Reveal key={id} delay={i * 0.08} className={i < 2 ? "h-full md:col-span-3" : "h-full md:col-span-2"}>
            <article className="glass h-full rounded-[28px] p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] certificate-frame bg-gradient-to-br from-sky-100 to-blue-100">
                <Image src={"/"+id+".png"} alt={name} fill className="object-contain p-4" sizes="(max-width: 768px) 95vw, 400px" />
                <Preview src={"/"+id+".png"} alt={name} />
              </div>
              <div className="px-3 pt-5 pb-4">
                {id === "mobile" && <p className="mb-3 inline-block rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-800">Flutter Developer · Government-certified training</p>}
                <p className="text-sm font-medium text-cyan">{issuer}{date && " · "+date}</p>
                <h3 className="font-display mt-2 text-2xl leading-tight font-semibold tracking-tight">{name}</h3>
                {id === "mobile" && <p className="mt-2 text-sm text-muted">80 hours · Jagannath University · EDGE Project</p>}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
