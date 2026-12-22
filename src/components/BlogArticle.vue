<script setup lang="ts">
import { computed } from 'vue'
import SiteFooter from './SiteFooter.vue'
import { allPosts, getPost } from '../blog'

const props = defineProps<{
  slug: string
}>()

const emit = defineEmits<{
  navigate: [path: string]
}>()

const post = computed(() => getPost(props.slug))

const related = computed(() =>
  allPosts.filter((p) => p.slug !== props.slug).slice(0, 3),
)
</script>

<template>
  <div class="article-page">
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

    <main class="article-main">
      <!-- ------------------------------------------------------- not found -->
      <section v-if="!post" class="article-missing">
        <p class="article-missing__code">404</p>
        <h1 class="article-missing__title">That article does not exist</h1>
        <p class="article-missing__text">
          The link may be old, or the article was moved. The rest of the blog is
          one tap away.
        </p>
        <button
          type="button"
          class="back-link back-link--button"
          @click="emit('navigate', '/blog')"
        >
          <span aria-hidden="true">&larr;</span> All articles
        </button>
      </section>

      <!-- ---------------------------------------------------------- article -->
      <article v-else class="article">
        <a
          class="back-link"
          href="/blog"
          @click.prevent="emit('navigate', '/blog')"
        >
          <span aria-hidden="true">&larr;</span> All articles
        </a>

        <p class="article__cat">{{ post.category }}</p>
        <h1 class="article__title">{{ post.title }}</h1>
        <p class="article__excerpt">{{ post.excerpt }}</p>

        <p class="article__meta">
          <time :datetime="post.datetime">{{ post.date }}</time>
          <span aria-hidden="true">·</span>
          <span>{{ post.readTime }}</span>
        </p>

        <figure class="article__cover">
          <img
            :src="post.cover.src"
            :alt="post.cover.alt"
            width="1400"
            height="900"
          />
        </figure>

        <div class="article__body">
          <template v-for="(block, i) in post.blocks" :key="i">
            <p v-if="block.type === 'p'" class="article__p">{{ block.text }}</p>

            <h2 v-else-if="block.type === 'h'" class="article__h">
              {{ block.text }}
            </h2>

            <ul v-else-if="block.type === 'ul'" class="article__ul">
              <li v-for="(item, j) in block.items" :key="j">{{ item }}</li>
            </ul>

            <blockquote v-else-if="block.type === 'quote'" class="article__quote">
              <p>{{ block.text }}</p>
              <cite v-if="block.cite">— {{ block.cite }}</cite>
            </blockquote>

            <figure v-else-if="block.type === 'img'" class="article__figure">
              <img
                :src="block.src"
                :alt="block.alt"
                loading="lazy"
                width="1100"
                height="730"
              />
              <figcaption v-if="block.caption">{{ block.caption }}</figcaption>
            </figure>
          </template>
        </div>

        <!-- --------------------------------------------------------- cta -->
        <aside class="article__cta">
          <h2 class="article__cta-title">Track your next meal in seconds</h2>
          <p class="article__cta-text">
            Type what you ate and log's AI estimates calories and macros
            instantly. Free to start.
          </p>
          <a class="article__cta-button" href="#download">
            <svg
              class="article__cta-apple"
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
        </aside>
      </article>

      <!-- ------------------------------------------------ more articles -->
      <section
        v-if="post && related.length"
        class="more"
        aria-label="More articles"
      >
        <h2 class="more__title">More articles</h2>

        <div class="more__grid">
          <a
            v-for="p in related"
            :key="p.slug"
            :href="'/blog/' + p.slug"
            class="post-card"
            @click.prevent="emit('navigate', '/blog/' + p.slug)"
          >
            <div class="post-card__media" aria-hidden="true">
              <img
                :src="p.cover.src"
                :alt="p.cover.alt"
                loading="lazy"
                width="480"
                height="400"
              />
            </div>
            <span class="post-cat">{{ p.category }}</span>
            <h3 class="post-card__title">{{ p.title }}</h3>
            <p class="post-card__excerpt">{{ p.excerpt }}</p>
          </a>
        </div>
      </section>
    </main>

    <SiteFooter @navigate="emit('navigate', $event)" />
  </div>
</template>

<style scoped>
.article-page {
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

.article-main {
  width: 100%;
  max-width: calc(1160px + 2 * var(--gutter));
  margin-inline: auto;
  padding: clamp(32px, 4.5vw, 60px) var(--gutter) clamp(40px, 6vw, 72px);
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #b4b4bc;
  transition: color 0.15s ease;
}

.back-link:hover {
  color: var(--accent);
}

.back-link--button {
  padding: 0;
  background: none;
  border: 0;
  font-family: inherit;
  cursor: pointer;
}

/* --------------------------------------------------------------- article */

.article {
  max-width: 760px;
  margin-inline: auto;
  text-align: left;
}

.article__cat {
  margin: clamp(28px, 4vw, 44px) 0 0;
  font-size: clamp(12px, 1vw, 14px);
  font-weight: 600;
  line-height: 1.2;
  color: var(--accent);
}

.article__title {
  margin: 12px 0 0;
  font-size: clamp(30px, 4vw, 52px);
  line-height: 1.08;
  font-weight: 800;
  letter-spacing: -0.025em;
  color: #fff;
}

.article__excerpt {
  margin: 16px 0 0;
  font-size: clamp(16px, 1.5vw, 20px);
  line-height: 1.5;
  color: #b4b4bc;
}

.article__meta {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  margin: 18px 0 0;
  font-size: 13px;
  font-weight: 500;
  color: #d4d4da;
}

.article__cover {
  margin: clamp(24px, 3.5vw, 36px) 0 0;
}

.article__cover img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: clamp(16px, 1.8vw, 24px);
}

.article__body {
  margin-top: clamp(28px, 4vw, 44px);
}

.article__p {
  margin: 0 0 1.35em;
  font-size: clamp(16px, 1.4vw, 19px);
  line-height: 1.7;
  color: #d7d7dd;
}

.article__h {
  margin: clamp(32px, 4vw, 48px) 0 0.7em;
  font-size: clamp(22px, 2.4vw, 30px);
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #fff;
}

.article__ul {
  margin: 0 0 1.35em;
  padding: 0;
  list-style-position: inside;
}

.article__ul li {
  margin-bottom: 0.6em;
  font-size: clamp(16px, 1.4vw, 19px);
  line-height: 1.65;
  color: #d7d7dd;
}

.article__ul li::marker {
  color: var(--accent);
}

.article__quote {
  margin: clamp(28px, 3.5vw, 40px) 0;
  padding: clamp(20px, 2.5vw, 28px) clamp(22px, 3vw, 32px);
  background: var(--card);
  border-left: 3px solid var(--accent);
  border-radius: 0 16px 16px 0;
}

.article__quote p {
  margin: 0;
  font-size: clamp(17px, 1.6vw, 21px);
  line-height: 1.5;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: #fff;
}

.article__quote cite {
  display: block;
  margin-top: 10px;
  font-size: 14px;
  font-style: normal;
  color: var(--muted);
}

.article__figure {
  margin: clamp(28px, 3.5vw, 40px) 0;
}

.article__figure img {
  width: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  border-radius: 18px;
}

.article__figure figcaption {
  margin-top: 10px;
  font-size: 14px;
  line-height: 1.5;
  color: var(--muted);
}

/* ------------------------------------------------------------------- cta */

.article__cta {
  margin-top: clamp(40px, 6vw, 64px);
  padding: clamp(28px, 4vw, 44px);
  background: var(--card);
  border-radius: clamp(20px, 2.2vw, 28px);
  text-align: center;
}

.article__cta-title {
  margin: 0;
  font-size: clamp(22px, 2.6vw, 32px);
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #fff;
}

.article__cta-text {
  max-width: 460px;
  margin: 12px auto 0;
  font-size: clamp(14px, 1.3vw, 17px);
  line-height: 1.55;
  color: var(--muted);
}

.article__cta-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: clamp(46px, 4vw, 56px);
  margin-top: clamp(18px, 2.4vw, 28px);
  padding-inline: clamp(24px, 2.5vw, 36px);
  border-radius: 999px;
  background: var(--accent);
  color: #121212;
  font-size: clamp(14px, 1.2vw, 17px);
  font-weight: 700;
  transition:
    filter 0.15s ease,
    transform 0.15s ease;
}

.article__cta-button:hover {
  filter: brightness(1.06);
  transform: translateY(-1px);
}

.article__cta-apple {
  width: 15px;
  height: 18px;
  fill: currentColor;
}

/* ----------------------------------------------------------- not found */

.article-missing {
  max-width: 560px;
  margin-inline: auto;
  padding: clamp(40px, 8vw, 90px) 0;
  text-align: center;
}

.article-missing__code {
  margin: 0;
  font-size: clamp(48px, 7vw, 84px);
  line-height: 1;
  font-weight: 900;
  letter-spacing: -0.03em;
  color: var(--accent);
}

.article-missing__title {
  margin: 14px 0 0;
  font-size: clamp(24px, 3vw, 34px);
  line-height: 1.15;
  font-weight: 700;
  color: #fff;
}

.article-missing__text {
  margin: 12px 0 clamp(20px, 3vw, 32px);
  font-size: clamp(15px, 1.3vw, 18px);
  line-height: 1.55;
  color: var(--muted);
}

/* -------------------------------------------------------- more articles */

.more {
  margin-top: clamp(56px, 8vw, 96px);
  padding-top: clamp(36px, 5vw, 56px);
  border-top: 1px solid var(--line);
}

.more__title {
  margin: 0;
  font-size: clamp(24px, 3vw, 36px);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #fff;
}

.more__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(32px, 4vw, 52px) clamp(20px, 2.5vw, 32px);
  margin-top: clamp(24px, 3vw, 36px);
}

.post-card {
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
  transition: transform 0.2s ease;
}

.post-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.post-card:hover .post-card__media {
  transform: translateY(-2px);
}

.post-cat {
  font-size: clamp(12px, 1vw, 14px);
  font-weight: 600;
  line-height: 1.2;
  color: var(--accent);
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
  .blog-header {
    flex-wrap: wrap;
  }

  .blog-header__left {
    gap: 18px;
  }

  .more__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .more__grid {
    grid-template-columns: 1fr;
  }
}
</style>
