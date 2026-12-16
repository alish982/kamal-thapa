import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { expertise } from "@/content/profile";

export function Expertise() {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="bg-sand py-24 md:py-36">
      <div className="shell">
        <SectionHeading id="expertise-title" title="The expertise" intro="From the first test plan to the final retest." />
        {expertise.map((category) => (
          <Reveal key={category.name} className="grid gap-8 border-t border-ink/30 py-12 lg:grid-cols-12">
            <h3 className="text-4xl lg:col-span-4">{category.name}</h3>
            <dl className="lg:col-span-8">
              {category.groups.map((group) => (
                <div key={group.label} className="grid gap-1 border-b border-stone py-4 first:pt-0 last:border-0 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="font-normal">{group.label}</dt>
                  <dd className="text-muted">{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
