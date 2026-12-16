import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experience } from "@/content/profile";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-night py-24 text-ivory md:py-36">
      <div className="shell">
        <SectionHeading id="experience-title" title="Experience" />
        <ol className="mx-auto max-w-6xl">
          {experience.map((job) => (
            <li key={job.period}>
              <Reveal className="grid gap-6 py-12 lg:grid-cols-12">
                <p className="font-serif text-2xl text-orange lg:col-span-3">{job.period}</p>
                <div className="lg:col-span-4">
                  <h3 className="text-4xl md:text-5xl">{job.role}</h3>
                  <p className="mt-3 text-stone">{job.company}<br />{job.place}</p>
                </div>
                <ul className="space-y-4 lg:col-span-5">{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </Reveal>
              <div className="stitch text-ivory/30" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
