export type PostCategory = 'Reviews' | 'Guides' | 'Comparisons' | 'Resources'

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'img'; src: string; alt: string; caption?: string }

export interface BlogPost {
  slug: string
  category: PostCategory
  title: string
  excerpt: string
  /** Human readable date, e.g. "August 10, 2026" */
  date: string
  /** ISO date used for the <time datetime> attribute */
  datetime: string
  readTime: string
  cover: { src: string; alt: string }
  featured?: boolean
  blocks: Block[]
}

/**
 * Builds a royalty-free (Unsplash License) image URL.
 * All photo IDs used by the blog are verified to resolve.
 */
export const img = (id: string, width = 1400): string =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`
