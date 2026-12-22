import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getTopics } from '@/lib/posts';

type Props = { params: Promise<{ topic: string }> };

export function generateStaticParams() {
  return getTopics().map(({ id }) => ({ topic: id }));
}

async function getTopic({ params }: Props) {
  const { topic } = await params;
  return getTopics().find(({ id }) => id === topic) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const { title, description } = await getTopic(props);
  return { title, description };
}

export default async function TopicPage(props: Props) {
  const { title, description, posts } = await getTopic(props);
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-8 sm:py-12">
      <Link href="/topics" className="text-sm text-fd-muted-foreground hover:underline">← 全部专题</Link>
      <header className="mb-6 mt-4">
        <h1 className="text-3xl font-semibold">{title} <span className="text-base font-normal text-fd-muted-foreground">{posts.length} 篇</span></h1>
        <p className="mt-3 text-sm leading-6 text-fd-muted-foreground">{description}</p>
      </header>
      <ul className="divide-y border-y">
        {posts.map(({ data, url }) => (
          <li key={url}>
            <Link className="group block py-4" href={url}>
              <time className="text-xs text-fd-muted-foreground">{data.date}</time>
              <h2 className="mt-1 text-lg font-semibold group-hover:underline">{data.title}</h2>
              <p className="mt-1 text-sm leading-6 text-fd-muted-foreground">{data.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
