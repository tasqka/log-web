<script setup lang="ts">
import { computed, ref } from 'vue'
import SiteFooter from './SiteFooter.vue'
import { featuredPost, posts, type BlogPost } from '../blog'

const emit = defineEmits<{
  navigate: [path: string]
}>()

type Category = 'All' | 'Reviews' | 'Guides' | 'Comparisons' | 'Resources'

const categories: Category[] = ['All', 'Reviews', 'Guides', 'Comparisons', 'Resources']
const activeCategory = ref<Category>('All')

const filteredPosts = computed<BlogPost[]>(() =>
  activeCategory.value === 'All'
    ? posts
    : posts.filter((p) => p.category === activeCategory.value),
)
</script>

<template>
  <div class="blog-page">
    <!-- ------------------------------------------------------------ header -->
    <header class="blog-header">
      <div class="blog-header__left">
        <a
          class="brand"
          href="/"
          aria-label="log — home"
          @click.prevent="emit('navigate', '/')"
        >
          <img src="/logo.svg" alt="log" width="70" height="35" />
        </a>

        <nav class="nav" aria-label="Primary">
          <a
            href="/blog"
            class="is-active"
            aria-current="page"
            @click.prevent="emit('navigate', '/blog')"
          >
            Blog
          </a>
          <a href="/about" @click.prevent="emit('navigate', '/about')">About</a>
          <a href="/legal" @click.prevent="emit('navigate', '/legal')">Legal</a>
        </nav>
      </div>

      <a class="blog-header__cta" href="#download">
        <svg
          class="blog-header__apple"
          viewBox="0 0 384 512"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
          />
        </svg>
        <span>Download on iOS</span>
      </a>
    </header>

    <main class="blog-main">
      <!-- -------------------------------------------------------- intro -->
      <section class="blog-intro">
        <h1 class="blog-title">Blog</h1>
        <p class="blog-subtitle">
          Guides, tips, and research to help you eat better, track smarter, and
          make your calories count.
        </p>
      </section>

      <!-- ----------------------------------------------------- featured -->
      <section class="featured" aria-label="Featured article">
        <a
          :href="'/blog/' + featuredPost.slug"
          class="featured__card"
          @click.prevent="emit('navigate', '/blog/' + featuredPost.slug)"
        >
          <div class="featured__media">
            <img
              :src="featuredPost.cover.src"
              :alt="featuredPost.cover.alt"
              width="1400"
              height="1050"
            />
          </div>
          <div class="featured__content">
            <span class="post-cat">{{ featuredPost.category }}</span>
            <h2 class="featured__title">{{ featuredPost.title }}</h2>
            <p class="featured__excerpt">{{ featuredPost.excerpt }}</p>
            <time class="featured__date" :datetime="featuredPost.datetime">
              {{ featuredPost.date }}
            </time>
          </div>
        </a>
      </section>

      <!-- ------------------------------------------------------ filters -->
      <nav class="filters" aria-label="Filter articles by category">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="filter-pill"
          :class="{ 'is-active': activeCategory === cat }"
          :aria-pressed="activeCategory === cat"
          @click="activeCategory = cat"
        >
          {{ cat }}
        </button>
      </nav>

      <!-- --------------------------------------------------- posts grid -->
      <section class="posts" aria-label="Articles">
        <article
          v-for="post in filteredPosts"
          :key="post.slug"
          class="post-card"
        >
          <a
            :href="'/blog/' + post.slug"
            class="post-card__link"
            @click.prevent="emit('navigate', '/blog/' + post.slug)"
          >
            <div class="post-card__media">
              <img
                :src="post.cover.src"
                :alt="post.cover.alt"
                loading="lazy"
                width="480"
                height="408"
              />
            </div>
            <span class="post-cat">{{ post.category }}</span>
            <h3 class="post-card__title">{{ post.title }}</h3>
            <p class="post-card__excerpt">{{ post.excerpt }}</p>
          </a>
        </article>
      </section>
    </main>

    <SiteFooter @navigate="emit('navigate', $event)" />
  </div>
</template>

<style scoped>
.blog-page {
  min-height: 100vh;
  background: var(--bg);
  color: #fff;
}

/* ---------------------------------------------------------------- header */

.blog-header {
  width: 100%;
  max-width: calc(var(--container) + 2 * var(--gutter));
  margin-inline: auto;
  padding: clamp(20px, 3vw, 36px) var(--gutter) 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.blog-header__left {
  display: flex;
  align-items: center;
  gap: clamp(20px, 3.5vw, 52px);
}

.brand img {
  width: clamp(40px, 4vw, 56px);
  height: auto;
}

.nav {
  display: flex;
  align-items: center;
  gap: clamp(16px, 2.5vw, 36px);
}

.nav a {
  font-size: clamp(14px, 1.2vw, 18px);
  line-height: 1;
  color: rgba(255, 255, 255, 0.85);
  transition: opacity 0.15s ease;
}

.nav a:hover,
.nav a.is-active {
  color: #fff;
}

.blog-header__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: clamp(36px, 3vw, 44px);
  padding-inline: clamp(14px, 1.8vw, 24px);
  border-radius: 999px;
  background: var(--accent);
  color: #121212;
  font-size: clamp(12px, 1vw, 14px);
  font-weight: 700;
  white-space: nowrap;
  transition:
    filter 0.15s ease,
    transform 0.15s ease;
}

.blog-header__cta:hover {
  filter: brightness(1.06);
  transform: translateY(-1px);
}

.blog-header__apple {
  width: 13px;
  height: 16px;
  fill: currentColor;
}

/* ------------------------------------------------------------------ main */

.blog-main {
  width: 100%;
  max-width: calc(1160px + 2 * var(--gutter));
  margin-inline: auto;
  padding: clamp(40px, 6vw, 84px) var(--gutter) clamp(40px, 6vw, 72px);
}

/* ----------------------------------------------------------------- intro */

.blog-title {
  margin: 0;
  font-size: clamp(36px, 4.5vw, 56px);
  line-height: 1.05;
  font-weight: 900;
  letter-spacing: -0.025em;
  color: #fff;
}

.blog-subtitle {
  max-width: 440px;
  margin: 14px 0 0;
  font-size: clamp(15px, 1.3vw, 18px);
  line-height: 1.45;
  color: #b4b4bc;
}

/* -------------------------------------------------------------- featured */

.featured {
  margin-top: clamp(24px, 3.5vw, 40px);
}

.featured__card {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  align-items: center;
  gap: clamp(24px, 4vw, 52px);
}

.featured__media {
  width: 100%;
  aspect-ratio: 4 / 3;
  border-radius: clamp(16px, 1.8vw, 24px);
  overflow: hidden;
  background: var(--card);
  transition: background 0.2s ease;
}

.featured__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.featured__card:hover .featured__media img {
  transform: scale(1.02);
}

.featured__card:hover .featured__media {
  background: #242428;
}

.featured__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}

.post-cat {
  display: inline-block;
  font-size: clamp(12px, 1vw, 14px);
  font-weight: 600;
  line-height: 1.2;
  color: var(--accent);
}

.featured__title {
  margin: 0;
  font-size: clamp(24px, 3vw, 38px);
  line-height: 1.16;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #fff;
}

.featured__excerpt {
  margin: 0;
  font-size: clamp(14px, 1.2vw, 16px);
  line-height: 1.55;
  color: var(--muted);
}

.featured__date {
  margin-top: 4px;
  font-size: 13px;
  font-weight: 500;
  color: #d4d4da;
}

/* --------------------------------------------------------------- filters */

.filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: clamp(44px, 6vw, 76px);
}

.filter-pill {
  height: 38px;
  padding-inline: 22px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 999px;
  background: #26262a;
  color: #c8c8d0;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition:
    background 0.15s ease,
    color 0.15s ease,
    border-color 0.15s ease;
}

.filter-pill:hover {
  background: #303036;
  color: #fff;
}

.filter-pill.is-active {
  background: var(--accent);
  border-color: var(--accent);
  color: #121212;
  font-weight: 600;
}

/* ------------------------------------------------------------ posts grid */

.posts {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(32px, 4vw, 52px) clamp(20px, 2.5vw, 32px);
  margin-top: clamp(28px, 3.5vw, 40px);
}

.post-card__link {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  height: 100%;
}

.post-card__media {
  width: 100%;
  aspect-ratio: 4 / 3.4;
  border-radius: 18px;
  overflow: hidden;
  background: var(--card);
  margin-bottom: 16px;
  transition:
    background 0.2s ease,
    transform 0.2s ease;
}

.post-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.post-card__link:hover .post-card__media {
  background: #242428;
  transform: translateY(-2px);
}

.post-card__title {
  margin: 8px 0 0;
  font-size: clamp(17px, 1.45vw, 20px);
  line-height: 1.28;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: #fff;
}

.post-card__excerpt {
  margin: 8px 0 0;
  font-size: 14px;
  line-height: 1.5;
  color: var(--muted);
}

/* ------------------------------------------------------------ responsive */

@media (max-width: 960px) {
  .featured__card {
    grid-template-columns: 1fr;
  }

  .posts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .blog-header {
    flex-wrap: wrap;
  }

  .blog-header__left {
    gap: 18px;
  }

  .posts {
    grid-template-columns: 1fr;
  }
}
</style>
