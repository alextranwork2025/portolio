import Link from "next/link";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { projects } from "@/data/projects";
import { createTranslator, getLocale, withLocale } from "@/lib/i18n";
type Props = { params: Promise<{ locale: string }> };
export default async function ProjectsPage({ params }: Props) { const locale = getLocale((await params).locale); const t = createTranslator(locale); return <PageContainer><SectionTitle eyebrow={t("nav.projects")} title={t("sections.projectsTitle")} description={t("sections.projectsDescription")} /><div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{projects.map((project) => <article key={project.slug} className="rounded-2xl border border-neutral-200 p-6 dark:border-neutral-800"><Badge>{project.industry}</Badge><h2 className="mt-4 font-serif text-2xl text-neutral-950 dark:text-neutral-50"><Link href={withLocale(locale, `/projects/${project.slug}`)}>{project.title}</Link></h2><p className="mt-3 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{project.description}</p></article>)}</div></PageContainer>; }
