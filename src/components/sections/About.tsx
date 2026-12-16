import { Reveal } from "@/components/ui/Reveal";
import { RevealImage } from "@/components/ui/RevealImage";
import { about } from "@/content/profile";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="shell py-24 md:py-40">
      <div className="grid items-start gap-14 lg:grid-cols-12">
        <RevealImage src="/images/craft.jpg" alt="Illustration: a magnifying glass over stitched leather" width={1200} height={1500} sizes="(min-width: 1024px) 40vw, 100vw" className="lg:col-span-5" />
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-16">
          <Reveal>
            <h2 id="about-title" className="display">Every detail, examined</h2>
            <p className="mt-10 font-serif text-3xl leading-snug">{about.lead}</p>
            {about.body.map((p) => <p key={p} className="mt-6 max-w-xl">{p}</p>)}
          </Reveal>
          <Reveal className="mt-14 grid gap-10 sm:grid-cols-2">
            {([["Areas of interest", about.interests], ["Strengths", about.strengths]] as const).map(([title, items]) => (
              <div key={title}>
                <h3 className="border-b border-ink pb-3 text-2xl">{title}</h3>
                <ul className="mt-4 space-y-1">{items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
