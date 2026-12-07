import { ContactForm } from "@/components/ContactForm";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div>
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Get in touch</h2>
          <p className="mt-4 text-lg text-soft">
            Have a site, an app or a video in mind? Tell me a bit about it. I take on
            freelance work, remotely, and I reply quickly.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
