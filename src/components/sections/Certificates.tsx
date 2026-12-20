import Image from "next/image";
import { Reveal, SectionHead } from "@/components/ui/Reveal";
import { Preview } from "@/components/ui/Preview";

const certificates = [
  ["flutter-ostad", "App Development with Flutter", "Ostad", ""],
  ["flutter-udemy", "Flutter & Dart – The Complete Guide", "Udemy", "4 Sep 2026"],
  ["flutter-tda", "Google Flutter & Dart", "The Digital Adda", "18 Jun 2026"],
];

export function Certificates() {
  return (
    <section id="certificates" className="container-page py-20 md:py-28">
      <SectionHead index="07" label="Certificates" lines={["Flutter & Dart", <span key="cert" className="text-shine">certificates.</span>]} />
      <div className="grid gap-6 md:grid-cols-3">
        {certificates.map(([id, name, issuer, date], i) => (
          <Reveal key={id} delay={i * 0.08} className="h-full">
            <article className="glass h-full rounded-[28px] p-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-gradient-to-br from-sky-100 to-blue-100">
                <Image src={"/"+id+".png"} alt={name} fill className="object-contain p-4" sizes="(max-width: 768px) 95vw, 400px" />
                <Preview src={"/"+id+".png"} alt={name} />
              </div>
              <div className="px-3 pt-5 pb-4">
                <p className="text-sm font-medium text-cyan">{issuer}{date && " · "+date}</p>
                <h3 className="font-display mt-2 text-2xl leading-tight font-semibold tracking-tight">{name}</h3>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
