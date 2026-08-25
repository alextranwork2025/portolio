import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { articles } from "@/data/articles";
import { formatDate } from "@/lib/utils";

export function ArticlesSection() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionTitle
            eyebrow="Knowledge"
            title="Writing about analysis, product thinking, and AI."
            description="Short notes from what I am learning, building, and refining in my BA practice."
          />
          <Button href="/articles" variant="secondary">View articles</Button>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {articles.map((article) => (
            <article key={article.slug} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
              <Image src={article.cover} alt="" width={640} height={360} className="h-44 w-full object-cover" />
              <div className="p-5">
                <Badge>{article.category}</Badge>
                <h3 className="mt-4 text-lg font-semibold leading-7 text-neutral-950 dark:text-neutral-50">
                  <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                </h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{article.description}</p>
                <p className="mt-4 text-xs text-neutral-500">{formatDate(article.date)} · {article.readingTime}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
