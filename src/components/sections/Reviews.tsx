import Image from "next/image";
import { Atmosphere } from "@/components/background/Atmosphere";
import { Reveal, SectionHead } from "@/components/ui/Reveal";
import { Spotlight } from "@/components/ui/Interactive";
import { reviews } from "@/content/profile";

export function Reviews() {
  return (
    <section id="reviews" className="relative isolate overflow-hidden py-20 md:py-28">
      <Atmosphere variant="experience" />
      <div className="container-page">
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <SectionHead
            index="03"
            label="Client reviews"
            lines={["What clients", <span key="b">say <span className="text-shine">after delivery.</span></span>]}
            intro="Feedback from clients I worked with on travel, nutrition, property and chat apps."
            className="!mb-0"
          />
          
        </div>

        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {reviews.map((r, i) => (
            <li key={r.client}>
              <Reveal delay={(i % 3) * 0.09} flip className="h-full">
                <Spotlight className="glass group flood-card card-fx h-full overflow-hidden rounded-[28px] p-6 md:p-7">
                  <span aria-hidden className="fill-fx" />
                  <figure className="flex h-full flex-col">
                    <span className="text-cyan font-semibold">★ {r.rating} / 5</span>
                    <blockquote className="mt-5 flex-1 text-[17px] font-medium leading-[1.55] tracking-[-0.01em]">
                      {r.text}
                    </blockquote>
                    <figcaption className="mt-7 flex items-center gap-3">
                      {r.photo ? (
                        <Image src={r.photo} alt="" width={46} height={46} className="h-[46px] w-[46px] rounded-full bg-white object-cover" />
                      ) : (
                        <span aria-hidden className="grid h-[46px] w-[46px] place-items-center rounded-full bg-accent font-display text-[18px] font-bold uppercase text-on-accent">
                          {r.client[0]}
                        </span>
                      )}
                      <span>
                        <span className="block text-[15px] font-semibold">{r.client}</span>
                        <span className="mt-0.5 flex items-center gap-1.5 text-[13.5px] text-muted">
                          {r.app}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </Spotlight>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
