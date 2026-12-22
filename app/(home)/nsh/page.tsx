import Link from 'next/link';
import { getPublishedPosts } from '@/lib/posts';
import { nsh } from '@/lib/source';

export const metadata = { title: 'NSH 专题' };

export default function NshPage() {
  const conversations = getPublishedPosts(nsh);
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10 sm:py-14">
      <header className="mb-6">
        <p className="text-xs tracking-widest text-fd-muted-foreground">NATIVE SHELL</p>
        <h1 className="mt-2 text-3xl font-semibold">NSH 专题</h1>
        <p className="mt-3 text-sm text-fd-muted-foreground">对话原文 · {conversations.length} 篇</p>
      </header>
      <ul className="divide-y border-y">
        {conversations.map(({ data, url }) => (
          <li key={url}>
            <Link className="group block py-6" href={url}>
              <time className="text-xs text-fd-muted-foreground">{data.date}</time>
              <h2 className="mt-2 text-xl font-semibold group-hover:underline">{data.title}</h2>
              <p className="mt-2 text-sm leading-6 text-fd-muted-foreground">{data.description}</p>
              <p className="mt-3 text-xs text-fd-muted-foreground">{data.tags.join(' · ')}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
