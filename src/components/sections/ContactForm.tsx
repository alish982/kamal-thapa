"use client";
import { type FormEvent } from "react";
import { profile } from "@/content/profile";

const field = "mt-1 block w-full border-0 border-b border-night/50 bg-transparent py-2 focus:border-night";

/** No server or data storage: the form opens a pre-filled draft in the visitor's email app. */
export function ContactForm() {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Portfolio enquiry from ${data.get("name")}`;
    const body = `${data.get("message")}\n\n${data.get("name")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={submit} className="space-y-7">
      <label className="block">Your name<input name="name" required autoComplete="name" className={field} /></label>
      <label className="block">Message<textarea name="message" required rows={4} className={`${field} resize-y`} /></label>
      <button type="submit" className="cursor-pointer bg-night px-8 py-3 text-ivory transition-colors hover:bg-ivory hover:text-night">Open email draft</button>
      <p className="text-sm">This opens your email app. Nothing is sent or stored by this site.</p>
    </form>
  );
}
