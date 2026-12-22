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

const posts = defineCollections({ type: 'doc', dir: 'content', schema });

export const blog = loader({
  baseUrl: '/',
  source: posts.toFumadocsSource(),
});
