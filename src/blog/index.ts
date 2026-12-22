import { featuredPost, postsA } from './postsA'
import { postsB } from './postsB'
import type { BlogPost } from './types'

export type { BlogPost, Block, PostCategory } from './types'
export { img } from './types'

/** Every article, featured first. */
export const allPosts: BlogPost[] = [featuredPost, ...postsA, ...postsB]

/** The featured article shown at the top of the blog index. */
export { featuredPost }

/** The article cards in the grid (featured excluded). */
export const posts: BlogPost[] = [...postsA, ...postsB]

export const getPost = (slug: string): BlogPost | undefined =>
  allPosts.find((p) => p.slug === slug)
