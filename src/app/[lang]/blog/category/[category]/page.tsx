import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogIndex } from "@/components/blog/index-page";
import { getBlog, hasLocale, localePath, locales } from "@/content";
import { getCategories, getPosts, summarise } from "@/lib/wp";
import { BlogShell } from "../../shell";

export const revalidate = 300;

export async function generateStaticParams() {
  const all = await Promise.all(locales.map(async (lang) => (await getCategories(lang)).map((c) => ({ lang, category: c.slug }))));
  return all.flat();
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/category/[category]">): Promise<Metadata> {
  const { lang, category } = await params;
  if (!hasLocale(lang)) return {};
  const found = (await getCategories(lang)).find((c) => c.slug === category);
  if (!found) return {};
  const path = `/blog/category/${category}/`;
  return {
    title: `${found.name} | ${getBlog(lang).meta.title}`,
    description: getBlog(lang).meta.description,
    alternates: { canonical: localePath(lang, path) },
  };
}

export default async function CategoryPage({ params }: PageProps<"/[lang]/blog/category/[category]">) {
  const { lang, category } = await params;
  if (!hasLocale(lang)) notFound();
  const categories = await getCategories(lang);
  const active = categories.find((c) => c.slug === category);
  if (!active) notFound();
  const posts = await getPosts(lang);
  return (
    <BlogShell locale={lang} page="/blog/">
      <BlogIndex t={getBlog(lang)} posts={posts.map((p) => summarise(p, lang))} categories={categories} active={active} />
    </BlogShell>
  );
}
