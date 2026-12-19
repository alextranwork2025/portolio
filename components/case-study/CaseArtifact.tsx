import { getCaseArtifact } from "@/data/case-artifacts";
import { label } from "@/data/mvp";
import { Badge } from "@/components/ui/Badge";
import type { Locale } from "@/types/content";

type Artifact = NonNullable<ReturnType<typeof getCaseArtifact>>;
export function ArtifactMatrix({artifact, locale}: {artifact:Artifact; locale:Locale}) {
  const l = (vi:string,en:string) => label(locale,vi,en);
  return <div>
    <h3 className="font-semibold">{artifact.sampleTitle}</h3>
    <p className="mt-2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{artifact.sampleDescription}</p>
    <div className="mt-4 space-y-3 md:hidden">
      {artifact.rows.map((row,i) => <dl key={i} className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950">
        {row.map((cell,j)=><div key={j} className={j ? "mt-3 border-t border-neutral-200 pt-3 dark:border-neutral-800" : ""}><dt className="text-xs font-semibold text-[var(--accent)]">{artifact.headings[j]}</dt><dd className="mt-1 text-sm leading-6">{cell}</dd></div>)}
      </dl>)}
    </div>
    <div className="mt-4 hidden overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 md:block">
      <table className="w-full table-fixed border-collapse text-left text-sm leading-6">
        <caption className="sr-only">{artifact.sampleTitle}</caption>
        <thead className="bg-[var(--accent-soft)]"><tr>{artifact.headings.map(h=><th scope="col" key={h} className="p-3 align-top font-semibold text-[var(--accent)]">{h}</th>)}</tr></thead>
        <tbody>{artifact.rows.map((row,i)=><tr key={i} className="border-t border-neutral-200 dark:border-neutral-800">{row.map((cell,j)=><td key={j} className="break-words p-3 align-top">{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
    <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-400">{l("Mẫu minh họa do portfolio xây dựng, không phải dữ liệu hay đặc tả hệ thống thực tế.","Portfolio-generated illustration, not actual system data or specifications.")}</p>
  </div>;
}

export function ArtifactRules({artifact,locale}: {artifact:Artifact;locale:Locale}) {
  const l=(vi:string,en:string)=>label(locale,vi,en);
  return <div className="space-y-3">{artifact.rules.map(r=><article id={r.id.toLowerCase()} key={r.id} className="scroll-mt-24 rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950">
    <div className="flex flex-wrap items-baseline gap-2"><Badge>{r.id}</Badge><h3 className="text-sm font-semibold">{r.requirement}</h3></div>
    <dl className="mt-3 space-y-2 text-sm leading-6"><div><dt className="font-semibold">{l("Điều kiện", "Condition")}</dt><dd>{r.condition}</dd></div><div><dt className="font-semibold">{l("Quyết định", "Decision")}</dt><dd>{r.decision}</dd></div></dl>
  </article>)}</div>;
}

export function ArtifactScenarios({artifact,locale}: {artifact:Artifact;locale:Locale}) {
  return <div className="space-y-3">{artifact.scenarios.map(s=><article key={s.id} className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950">
    <div className="flex flex-wrap items-center gap-3"><Badge>{s.id}</Badge><a href={`#${s.rule.toLowerCase()}`} className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--accent)] underline">{label(locale,"Quy tắc","Rule")} {s.rule}</a></div>
    <dl className="mt-2 divide-y divide-neutral-200 text-sm leading-6 dark:divide-neutral-800">{[["Given",s.given],["When",s.when],["Then",s.then]].map(([title,value])=><div key={title} className="grid gap-1 py-2 sm:grid-cols-[64px_1fr]"><dt className="font-semibold text-[var(--accent)]">{title}</dt><dd>{value}</dd></div>)}</dl>
  </article>)}</div>;
}
