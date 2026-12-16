import Image from "next/image";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="grid lg:min-h-[calc(100svh-8rem)] lg:grid-cols-[7fr_5fr]">
      <div className="shell flex flex-col justify-center py-12">
        <p className="font-serif text-2xl text-rust md:text-3xl">{profile.title}</p>
        <h1 id="hero-title" className="mt-4 text-[clamp(5rem,min(15vw,20svh),13rem)] leading-[0.82] tracking-[-0.02em]">
          <span className="block">Kamal</span>
          <span className="block pl-[0.6em]">Thapa</span>
        </h1>
        <div className="mt-8 max-w-md md:ml-auto md:mr-6">
          <p>Three years in manual testing of web and mobile applications across streaming, fintech and CRM, helping teams deliver software that holds up.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href="#projects" className="bg-ink px-8 py-3 text-ivory transition-colors hover:bg-rust">Discover my work</a>
            <a href="#contact" className="border-b border-ink py-1 transition-colors hover:border-rust hover:text-rust">Get in touch</a>
          </div>
        </div>
      </div>
      <figure className="relative min-h-[70svh] overflow-hidden bg-orange lg:min-h-full">
        <Image src="/images/portrait.jpg" alt={profile.portraitIsPlaceholder ? "Portrait placeholder" : `Portrait of ${profile.name}`} fill priority sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-bottom" />
        {profile.portraitIsPlaceholder && <figcaption className="absolute right-4 top-4 bg-ivory px-3 py-1 text-xs">Portrait to follow</figcaption>}
      </figure>
    </section>
  );
}
