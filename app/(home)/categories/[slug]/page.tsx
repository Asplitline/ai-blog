import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleCard } from '@/components/blog/article-card';
import { getCategories, getPostsByCategory } from '@/lib/posts';

const nshDescription = '从实际开发问题出发，记录 Native Shell 的方案取舍、源码依据和实验结果。';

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
    title: slug === 'nsh' ? 'NSH 专题' : category.name,
    description: slug === 'nsh' ? nshDescription : `${category.name} 分类下的技术文章。`,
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

  const posts = getPostsByCategory(slug);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-14 md:py-20">
      <header className="mb-10 max-w-3xl">
        <p className="text-sm font-medium text-fd-muted-foreground">{slug === 'nsh' ? 'Native Shell' : 'Category'}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{slug === 'nsh' ? 'NSH 专题' : category.name}</h1>
        {slug === 'nsh' && (
          <p className="mt-3 leading-7 text-fd-muted-foreground">{nshDescription}</p>
        )}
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
