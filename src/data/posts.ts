import type { ReactNode } from 'react';

export type Post = {
  href: `/blog/${string}`;
  title: string;
  date: string;
  byline: string;
  body: ReactNode;
};

const files = import.meta.glob<Post>('./posts/*.tsx', { eager: true, import: 'default' });

export const posts = Object.values(files).sort((a, b) => b.date.localeCompare(a.date));
