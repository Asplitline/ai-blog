import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/blog/article-card';
import { getCategories, getNshLessons, getPostsByCategory } from '@/lib/posts';

export function generateStaticParams() {
  return getCategories().map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategories().find((item) => item.slug === slug);
  if (!category) notFound();

  return {
    title: category.name,
    description: `${category.name} 分类下的技术文章。`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategories().find((item) => item.slug === slug);
  if (!category) notFound();

  if (slug === 'nsh') {
    const lessons = getNshLessons();
    return (
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-8 md:py-12">
        <header className="mb-6">
          <p className="text-xs font-medium tracking-widest text-fd-muted-foreground">
            NATIVE SHELL · v0.10.1
          </p>
          <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">NSH 专题 · 做一张跨端报价卡</h1>
          <p className="mt-3 text-sm leading-6 text-fd-muted-foreground">
            共 {lessons.length} 讲。用模拟行情练习 TSX，跟踪一次价格更新，再决定哪些能力交给 Rust、哪些改动可以动态发布。
          </p>
        </header>
        <ol className="divide-y rounded-xl border bg-fd-card">
          {lessons.map(({ url, data }) => (
            <li key={url}>
              <Link href={url} className="block px-5 py-4 hover:bg-fd-accent/50">
                <h2 className="font-semibold">{data.title}</h2>
                <p className="mt-1 text-sm leading-6 text-fd-muted-foreground">{data.description}</p>
              </Link>
            </li>
          ))}
        </ol>
      </main>
    );
  }

  const posts = getPostsByCategory(slug);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-14 md:py-20">
      <header className="mb-10 max-w-3xl">
        <p className="text-sm font-medium text-fd-muted-foreground">Category</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{category.name}</h1>
        <p className="mt-4 text-fd-muted-foreground">{category.count} 篇文章</p>
      </header>

      <div className="grid gap-4">
        {posts.map((post) => (
          <ArticleCard key={post.url} post={post} />
        ))}
      </div>
    </main>
  );
}
