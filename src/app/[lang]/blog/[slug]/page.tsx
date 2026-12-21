import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/blog/article";
import { getBlog, hasLocale, localePath, locales } from "@/content";
import { getPost, getPosts, summarise } from "@/lib/wp";
import { BlogShell } from "../shell";

export const revalidate = 300;

export async function generateStaticParams() {
  const all = await Promise.all(locales.map(async (lang) => (await getPosts(lang)).map((p) => ({ lang, slug: p.slug }))));
  return all.flat();
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const post = await getPost(lang, decodeURIComponent(slug));
  if (!post) return {};
  return {
    title: `${post.title} | Cotactic Media`,
    description: post.description,
    alternates: { canonical: localePath(lang, `/blog/${post.slug}/`) },
    openGraph: { type: "article", publishedTime: post.date, images: post.cover ? [post.cover.src] : undefined },
  };
}

export default async function ArticlePage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const post = await getPost(lang, decodeURIComponent(slug));
  if (!post) notFound();
  const pool = await getPosts(lang, { category: post.category?.slug });
  const related = pool.filter((p) => p.id !== post.id).slice(0, 3);
  return (
    <BlogShell locale={lang} page="/blog/">
      <Article post={post} summary={summarise(post, lang)} related={related.map((p) => summarise(p, lang))} t={getBlog(lang)} locale={lang} />
    </BlogShell>
  );
}
