import Link from 'next/link';
import { getTopics } from '@/lib/posts';

export const metadata = { title: '专题' };

export default function TopicsPage() {
  const groups = getTopics();
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-8 sm:py-12">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight">专题</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {groups.map(({ id, title, description, posts }) => (
          <Link key={id} href={`/topics/${id}`}
            className="group flex flex-col rounded-2xl border bg-fd-card p-5 transition-colors hover:border-fd-primary/40 hover:bg-fd-accent/40 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl font-semibold">{title}</h2>
              <span className="rounded-full bg-fd-muted px-2.5 py-1 text-xs">{posts.length} 篇</span>
            </div>
            <p className="mb-6 mt-2 flex-1 text-sm leading-6 text-fd-muted-foreground">{description}</p>
            <div className="border-t pt-4">
              <p className="text-xs text-fd-muted-foreground">最近发布 · {posts[0].data.date}</p>
              <p className="mt-2 line-clamp-2 text-sm font-medium leading-6 group-hover:underline">{posts[0].data.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
