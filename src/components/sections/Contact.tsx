import { TextLink } from "@/components/ui/TextLink";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/content/profile";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-orange py-24 text-night md:py-36">
      <div className="shell grid gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <h2 id="contact-title" className="text-[clamp(3.25rem,7.5vw,7rem)]">Let us make it flawless.</h2>
          <p className="mt-8 max-w-md">Have a release that needs a careful pair of eyes, or a team that needs a tester? Write to Kamal.</p>
          <a href={`mailto:${profile.email}`} className="underline-grow mt-10 inline-block break-all font-serif text-[clamp(1.5rem,3.2vw,2.5rem)] font-normal">{profile.email}</a>
          <ul className="mt-6 flex gap-8">{profile.links.map((l) => <li key={l.href}><TextLink {...l} /></li>)}</ul>
        </Reveal>
        <Reveal className="lg:col-span-4 lg:col-start-9"><ContactForm /></Reveal>
      </div>
    </section>
  );
}
