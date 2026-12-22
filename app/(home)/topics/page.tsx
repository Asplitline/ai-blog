import Link from 'next/link';
import { getTopics } from '@/lib/posts';

export const metadata = { title: '专题' };

export default function TopicsPage() {
  const groups = getTopics();

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-6 sm:py-8">
      <h1 className="mb-3 text-xl font-medium tracking-tight">专题</h1>
      <ul className="divide-y divide-fd-border/60">
        {groups.map(({ id, title, posts }) => {
          const date = posts[0].data.date;

          return (
            <li key={id}>
              <Link
                href={`/topics/${id}`}
                className="group flex items-center gap-3 py-3 text-sm focus-visible:outline-offset-4"
              >
                <span className="min-w-0 truncate font-medium group-hover:underline underline-offset-4">{title}</span>
                <span className="shrink-0 text-xs text-fd-muted-foreground">{posts.length} 篇</span>
                <time dateTime={date} className="ml-auto shrink-0 text-xs tabular-nums text-fd-muted-foreground">
                  <span className="sr-only">最近发布于</span>
                  {date}
                </time>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
