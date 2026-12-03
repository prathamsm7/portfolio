import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download } from "lucide-react";
import data from "@/data/portfolio.json";
import { PrintButton } from "@/components/print-button";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume for ${data.brand.name}, ${data.brand.title}.`
};

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-zinc-100 py-8 text-zinc-900 print:bg-white print:py-0">
      <div className="mx-auto mb-5 flex w-[min(100%-2rem,900px)] flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-black"
        >
          <ArrowLeft className="size-4" /> Back to portfolio
        </Link>
        <div className="flex items-center gap-2">
          <a
            href={data.links.resumePdf}
            download
            className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-700 hover:border-zinc-500 hover:text-black"
          >
            <Download className="size-4" /> Download PDF
          </a>
          <PrintButton />
        </div>
      </div>
      <article className="mx-auto w-[min(100%-2rem,900px)] bg-white p-8 shadow-xl print:w-full print:p-0 print:shadow-none sm:p-14">
        <header className="border-b border-zinc-200 pb-9">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-700">
            {data.brand.title}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">
            {data.brand.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-600">
            {data.brand.subheadline}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-500">
            <span>{data.brand.location}</span>
            <a href={data.links.email}>{data.brand.email}</a>
            <span>{data.brand.phone}</span>
            <a href={data.links.github}>github.com/prathamsm7</a>
            <a href={data.links.linkedin}>LinkedIn</a>
          </div>
        </header>

        <section className="py-9">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
            Experience
          </h2>
          <div className="mt-6 space-y-8">
            {data.experience.roles.map((role) => (
              <div key={role.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold">
                    {role.role} · {role.company}
                  </h3>
                  <span className="text-xs text-zinc-500">{role.period}</span>
                </div>
                <p className="mt-1 text-xs text-zinc-500">
                  {role.location} · {role.type}
                </p>
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {role.summary}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm leading-6 text-zinc-600">
                  {role.highlights.map((highlight) => (
                    <li key={highlight}>• {highlight}</li>
                  ))}
                </ul>
                <p className="mt-3 text-xs leading-5 text-zinc-500">
                  {role.stack.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-zinc-200 py-9">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
            Projects
          </h2>
          <div className="mt-6 space-y-7">
            {data.projects.map((project) => (
              <div key={project.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold">{project.name}</h3>
                  <span className="text-xs text-zinc-500">{project.category}</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {project.outcome}
                </p>
                <ul className="mt-3 space-y-1.5 text-sm leading-6 text-zinc-600">
                  {project.tradeoffs.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
                <p className="mt-3 text-xs leading-5 text-zinc-500">
                  {project.stack.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-zinc-200 py-9">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
            Skills
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {data.capabilities.map((group) => (
              <div key={group.title}>
                <h3 className="font-semibold">{group.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  {group.skills.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-zinc-200 py-9">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
            Education
          </h2>
          <div className="mt-6 space-y-4">
            {data.education.map((item) => (
              <div key={item.school}>
                <h3 className="font-semibold">{item.program}</h3>
                <p className="mt-1 text-sm text-zinc-600">
                  {item.school} · {item.location}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border-t border-zinc-200 pt-9">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
            Certifications
          </h2>
          <ul className="mt-5 space-y-2 text-sm leading-6 text-zinc-600">
            {data.certifications.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
