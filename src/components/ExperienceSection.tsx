import { Award, Briefcase, GraduationCap } from "lucide-react";
import {
  EXPERIENCE,
  HONORS_AND_CERTS,
  SITE_PROFILE,
  SKILL_GROUPS,
} from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <>
      <section
        id="experience"
        className="border-t border-white/10 py-12 sm:py-20 lg:py-24"
        aria-labelledby="experience-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
            02 // Experience &amp; Education
          </p>
          <h2
            id="experience-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Engineering Experience &amp; Foundations
          </h2>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              {EXPERIENCE.map((item) => (
                <article
                  key={`${item.company}-${item.role}`}
                  className="hairline-panel p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2 text-amber-300">
                        <Briefcase className="h-4 w-4 shrink-0" />
                        <span className="font-mono text-xs uppercase tracking-wider">
                          {item.company}
                        </span>
                      </div>
                      {item.organizationNote && (
                        <p className="mt-0.5 text-xs text-slate-400">
                          {item.organizationNote}
                        </p>
                      )}
                      <h3 className="mt-2 font-display text-xl font-semibold text-white">
                        {item.role}
                      </h3>
                    </div>

                    <div className="text-left font-mono text-xs text-slate-400 sm:text-right">
                      <div className="text-slate-200">{item.period}</div>
                      <div className="mt-0.5">{item.location}</div>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-amber-400" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/8 pt-4">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="space-y-6 lg:col-span-5">
              <div className="hairline-panel p-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-300">
                  <GraduationCap className="h-4 w-4" />
                  <span>Education</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-white">
                  {SITE_PROFILE.education.institution}
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  {SITE_PROFILE.education.degree}
                </p>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  {SITE_PROFILE.education.period} · {SITE_PROFILE.education.location}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/8 pt-4">
                  {SITE_PROFILE.education.coursework.map((course) => (
                    <span
                      key={course}
                      className="border border-white/8 bg-[#07090d] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <div className="hairline-panel p-6">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-300">
                  <Award className="h-4 w-4" />
                  <span>Honors &amp; Verified Credentials</span>
                </div>

                <ul className="mt-4 divide-y divide-white/8">
                  {HONORS_AND_CERTS.map((cert) => (
                    <li key={cert.title} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-white">
                          {cert.title}
                        </span>
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-amber-300/90">
                        {cert.issuer}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {cert.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="stack"
        className="border-t border-white/10 py-12 sm:py-20 lg:py-24"
        aria-labelledby="stack-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-amber-400">
            03 // Technical Matrix
          </p>
          <h2
            id="stack-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
          >
            Core Stack &amp; Infrastructure Capabilities
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div key={group.domain} className="hairline-panel p-5">
                <div className="font-mono text-[11px] text-slate-500">
                  {group.code}
                </div>
                <h3 className="mt-1 font-display text-lg font-semibold text-white">
                  {group.domain}
                </h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="border border-white/10 bg-[#07090d] px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
