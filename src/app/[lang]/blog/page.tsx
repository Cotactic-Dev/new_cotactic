import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogIndex } from "@/components/blog/index-page";
import { getBlog, hasLocale, localePath } from "@/content";
import { getCategories, getPosts, summarise } from "@/lib/wp";
import { BlogShell } from "./shell";

export const revalidate = 300;

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getBlog(lang);
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: localePath(lang, "/blog/"), languages: { th: "/blog/", en: "/en/blog/", "x-default": "/blog/" } },
  };
}

export default async function BlogPage({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const [posts, categories] = await Promise.all([getPosts(lang), getCategories(lang)]);
  return (
    <BlogShell locale={lang} page="/blog/">
      <BlogIndex t={getBlog(lang)} posts={posts.map((p) => summarise(p, lang))} categories={categories} />
    </BlogShell>
  );
}
