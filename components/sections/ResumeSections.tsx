import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ExperienceGrid } from "@/components/project/ExperienceGrid";
import { profile } from "@/data/profile";
import { getWorkHistory, education, competencies } from "@/data/resume";
import { getExperience } from "@/data/experience";
import { label } from "@/data/mvp";
import { withLocale } from "@/lib/i18n";
import type { Locale } from "@/types/content";

const panel = "min-w-0 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 sm:p-6";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

export function ResumeContactEducation({locale}:{locale:Locale}) {
  const l=(vi:string,en:string)=>label(locale,vi,en);
  return <Container className="grid gap-4 py-7 md:grid-cols-2 sm:py-10">
    <section id="resume-contact" aria-labelledby="contact-title" className={panel}>
      <h2 id="contact-title" className="font-serif text-2xl">{l("Liên hệ","Contact")}</h2>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex min-h-11 items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]"><Icon name="mail"/></span><div className="min-w-0"><dt className="text-xs text-neutral-600 dark:text-neutral-400">Email</dt><dd><a href={`mailto:${profile.email}`} className={`break-all font-medium text-[var(--accent)] hover:underline ${focus}`}>{profile.email}</a></dd></div></div>
        <div className="flex min-h-11 items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]"><Icon name="link"/></span><div className="min-w-0"><dt className="text-xs text-neutral-600 dark:text-neutral-400">GitHub</dt><dd><a href={profile.github} className={`break-all font-medium text-[var(--accent)] hover:underline ${focus}`}>{profile.github.split("/").at(-1)}</a></dd></div></div>
        <div className="flex min-h-11 items-center gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]"><Icon name="briefcase"/></span><div><dt className="text-xs text-neutral-600 dark:text-neutral-400">{l("Địa điểm","Location")}</dt><dd className="font-medium">{l("Hà Nội, Việt Nam","Hanoi, Vietnam")}</dd></div></div>
      </dl>
    </section>
    <section id="resume-education" aria-labelledby="education-title" className={panel}>
      <h2 id="education-title" className="font-serif text-2xl">{l("Học vấn","Education")}</h2>
      <div className="mt-5 flex items-start gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]"><Icon name="document"/></span>
        <div className="min-w-0"><h3 className="text-lg font-semibold">{education.school}</h3><p className="mt-1 text-sm text-neutral-700 dark:text-neutral-300">{education.field}</p><p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{education.period}</p><div className="mt-4 flex flex-wrap gap-2">{education.honors.map(h=><Badge key={h} className="border-[var(--accent)] text-[var(--accent)]">{h}</Badge>)}</div></div>
      </div>
    </section>
  </Container>;
}

export function ResumeWorkExperience({locale}:{locale:Locale}) {
  const l=(vi:string,en:string)=>label(locale,vi,en);
  const projects = getExperience(locale);
  const jobs = getWorkHistory(locale);
  return <section id="work-experience" aria-labelledby="work-title" className="border-t border-neutral-200 py-8 dark:border-neutral-800 sm:py-11">
    <Container>
      <div className="flex flex-wrap items-end justify-between gap-3"><h2 id="work-title" className="font-serif text-3xl leading-tight sm:text-4xl">{l("Kinh nghiệm làm việc","Work Experience")}</h2><Button href={withLocale(locale,"/about")} variant="secondary">{l("Hồ sơ đầy đủ","Full profile")}</Button></div>
      <ol className="relative mt-6 space-y-5 border-l-2 border-neutral-200 pl-5 dark:border-neutral-800 sm:ml-2 sm:pl-8">
        {jobs.map((job,i)=><li key={job.company} className="relative min-w-0">
          <span aria-hidden="true" className={`absolute -left-[1.65rem] top-6 h-4 w-4 rounded-full border-4 border-[var(--background)] sm:-left-[2.4rem] ${i===0?"bg-[var(--accent)]":"bg-neutral-400 dark:bg-neutral-600"}`}/>
          <article className={`${panel} ${i===0?"!border-[var(--accent)]":""}`}>
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
              <div className="min-w-0"><h3 className="font-serif text-xl font-semibold leading-tight sm:text-2xl">{job.company}</h3><p className="mt-1 text-sm font-semibold text-[var(--accent)] sm:text-base">{job.role}</p></div>
              <p className="rounded-lg bg-[var(--accent-soft)] px-3 py-2 text-xs font-medium leading-5 text-[var(--accent)] sm:text-sm">{job.period}</p>
            </div>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-neutral-700 marker:text-[var(--accent)] dark:text-neutral-300">{job.contributions.map(c=><li key={c}>{c}</li>)}</ul>
            <div className="mt-4 flex flex-wrap gap-2">{job.tags.map(tag=><Badge key={tag}>{tag}</Badge>)}</div>
            {job.projects.length>0&&<div className="mt-4 flex flex-wrap gap-x-5 border-t border-neutral-200 pt-2 dark:border-neutral-800">{job.projects.map(slug=>{const p=projects.find(p=>p.slug===slug);return p?<Link key={slug} href={withLocale(locale,`/projects/${slug}`)} className={`flex min-h-11 items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:underline ${focus}`}>{p.name}<Icon name="arrow" className="h-4 w-4 shrink-0"/></Link>:null})}</div>}
          </article>
        </li>)}
      </ol>
    </Container>
  </section>;
}

export function ResumeProjects({locale}:{locale:Locale}) {
  const l=(vi:string,en:string)=>label(locale,vi,en);
  return <section id="selected-projects" className="border-t border-neutral-200 py-8 dark:border-neutral-800 sm:py-11">
    <Container><div className="flex flex-wrap items-end justify-between gap-3"><SectionTitle title={l("Dự án tiêu biểu","Selected Projects")}/><Button href={withLocale(locale,"/projects")} variant="secondary">{l("Tất cả dự án","All projects")}</Button></div><div className="mt-5"><ExperienceGrid locale={locale}/></div></Container>
  </section>;
}

export function ResumeCompetencies({locale}:{locale:Locale}) {
  const l=(vi:string,en:string)=>label(locale,vi,en);
  return <section id="core-competencies" className="border-t border-neutral-200 py-8 dark:border-neutral-800 sm:py-11">
    <Container><div className="flex flex-wrap items-end justify-between gap-3"><SectionTitle title={l("Năng lực chuyên môn","Core Competencies")}/><Button href={withLocale(locale,"/skills")} variant="secondary">{l("Tất cả kỹ năng","All skills")}</Button></div>
      <div className="mt-5 grid gap-4 md:grid-cols-2">{competencies.map(group=><article key={group.title.en} className={panel}><div className="flex items-center gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]"><Icon name={group.icon}/></span><h3 className="font-serif text-xl">{group.title[locale]}</h3></div><div className="mt-4 flex flex-wrap gap-2">{group.tags.map(tag=><Badge key={tag}>{tag}</Badge>)}</div></article>)}</div>
    </Container>
  </section>;
}
