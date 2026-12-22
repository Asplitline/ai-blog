import { defineCollections } from 'fumadocs-mdx/macro';
import { loader } from 'fumadocs-core/source';
import { pageSchema } from 'fumadocs-core/source/schema';
import { z } from 'zod';

const schema = pageSchema.extend({
  date: z.string(),
  category: z.string().min(1),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});

const posts = defineCollections({ type: 'doc', dir: 'content/posts', schema });
const conversations = defineCollections({ type: 'doc', dir: 'content/nsh', schema });

export const nsh = loader({
  baseUrl: '/nsh',
  source: conversations.toFumadocsSource(),
});

export const blog = loader({
  baseUrl: '/posts',
  source: posts.toFumadocsSource(),
});
