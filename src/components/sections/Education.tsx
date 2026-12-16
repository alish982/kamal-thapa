import { Reveal } from "@/components/ui/Reveal";
import { education } from "@/content/profile";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="shell py-24 text-center md:py-36">
      <Reveal>
        <h2 id="education-title" className="text-3xl text-rust">Education</h2>
        <p className="mx-auto mt-8 max-w-4xl font-serif text-[clamp(2.25rem,5vw,4rem)] leading-tight text-balance">{education.degree}</p>
        <p className="mt-6">{education.school}</p>
        <p className="text-muted">{education.date}</p>
      </Reveal>
    </section>
  );
}
