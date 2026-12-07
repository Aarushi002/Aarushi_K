import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ContactSection } from "@/components/ContactSection";
import { HandmadeSlot } from "@/components/HandmadeSlot";
import { HeroVisual } from "@/components/HeroVisual";
import { ProjectRow } from "@/components/ProjectsShowcase";
import { SectionHeader } from "@/components/SectionHeader";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

const featured = projects.filter((p) => p.featured);

export default function Home() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-14 md:px-8 md:pt-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16 lg:pb-28">
        <div>
          <h1 className="font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I&apos;m Aarushi.
            <span className="mt-3 block text-[0.55em] font-semibold leading-tight text-soft">
              I&apos;m a <span className="text-accent">software developer.</span>
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-lg text-soft">
            I build websites, full-stack applications, eCommerce stores and automations.
            I work primarily with React, Node.js, Express and MongoDB, along with Shopify
            and WordPress. I&apos;ve built over 20 live projects and run my own development
            studio,{" "}
            <a
              href="https://www.redblacknode.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline decoration-brand decoration-2 underline-offset-4"
            >
              RedBlackNode
            </a>
            . When I&apos;m not writing code, I&apos;m usually experimenting with AI
            filmmaking and video production.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-6 py-3 font-bold text-on-accent transition-colors hover:bg-accent-hover"
            >
              See my work <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-ink px-6 py-3 font-bold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Hire me
            </Link>
          </div>
        </div>

        <HeroVisual />
      </section>

      <section id="about" className="scroll-mt-20 border-y border-line bg-tint">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[320px_1fr] lg:gap-16">
          <div className="space-y-6">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-lg lg:max-w-none">
              <Image
                src="/about/portrait.png"
                alt="Aarushi Krishna"
                fill
                sizes="(max-width: 1024px) 320px, 320px"
                className="object-cover object-top"
              />
            </div>
            <HandmadeSlot />
          </div>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">About me</h2>
            <div className="mt-6 space-y-5 text-lg text-soft">
              <p>
                I&apos;m a software developer who likes turning ideas into clean,
                interactive and slightly addictive web experiences.
              </p>
              <p>
                I&apos;ve worked in fast-moving startups and in large MNC teams. The first
                taught me to move quickly, the second to build things that hold up. Most
                days I&apos;m working across the stack, from the frontend people touch to
                the APIs and databases behind it.
              </p>
              <p>
                When I&apos;m not coding I&apos;m watching films, reading, or noticing small UI
                details most people skip. I think they make all the difference.
              </p>
            </div>

            <h3 className="mt-14 font-display text-xl font-extrabold">What I work with</h3>
            <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {skillGroups.map((g) => (
                <div key={g.id}>
                  <dt className="font-bold text-ink">{g.label}</dt>
                  <dd className="mt-1 text-soft">{g.skills.map((s) => s.name).join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
        <SectionHeader
          title="A few websites I've built"
          intro={`${featured.length} of the ${projects.length} live sites. Each one opens in a new tab.`}
        />
        <ul className="divide-y divide-line border-y border-line">
          {featured.map((p) => (
            <li key={p.id}>
              <ProjectRow project={p} />
            </li>
          ))}
        </ul>
        <Link
          href="/projects"
          className="mt-8 inline-flex items-center gap-2 font-bold text-accent underline-offset-4 hover:underline"
        >
          All {projects.length} websites <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      </section>

      <section className="bg-black text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:flex-row md:items-center md:gap-14 md:px-8">
          <Image
            src="/branding/redblacknode-logo.png"
            alt="RedBlackNode logo"
            width={1024}
            height={1024}
            sizes="200px"
            className="h-auto w-40 shrink-0 md:w-52"
          />
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-extrabold text-brand sm:text-3xl">RedBlackNode</h2>
            <p className="mt-3 text-lg text-white/80">
              My own business. We build software for startups and companies, from the
              first line of code through to deployment.
            </p>
            <a
              href="https://www.redblacknode.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-brand px-5 py-2.5 font-bold text-brand transition-colors hover:bg-brand hover:text-black"
            >
              redblacknode.com <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
