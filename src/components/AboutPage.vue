<script setup lang="ts">
import SiteFooter from './SiteFooter.vue'

const emit = defineEmits<{
  navigate: [path: string]
}>()
</script>

<template>
  <div class="about-page">
    <!-- ------------------------------------------------------------ header -->
    <header class="about-header">
      <div class="about-header__left">
        <a
          class="brand"
          href="/"
          aria-label="log — home"
          @click.prevent="emit('navigate', '/')"
        >
          <img src="/logo.svg" alt="log" width="70" height="35" />
        </a>

        <nav class="nav" aria-label="Primary">
          <a href="/blog" @click.prevent="emit('navigate', '/blog')">Blog</a>
          <a
            href="/about"
            class="is-active"
            aria-current="page"
            @click.prevent="emit('navigate', '/about')"
          >
            About
          </a>
          <a href="/legal" @click.prevent="emit('navigate', '/legal')">Legal</a>
        </nav>
      </div>

      <a class="about-header__cta" href="#download">
        <svg
          class="about-header__apple"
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

    <!-- -------------------------------------------------------------- main -->
    <main class="about-main">
      <h1 class="about-title">Why this app even exists</h1>
      <p class="about-subtitle">a little about why I made log.</p>

      <article class="about-card">
        <h2 class="about-card__heading">Hi, I'm Adham 👋</h2>

        <p>
          I made log because I was frustrated with how complicated food tracking
          is. Most apps felt like homework. Scanning barcodes, searching endless
          databases, and weighing everything before I could eat.
        </p>

        <p>
          I wanted something I'd actually keep using. So I built a tracker where
          you just type what you ate and the AI does the math. The calories, the
          macros, the targets in seconds, not minutes.
        </p>

        <p>
          I also know how much the numbers matter. Whether you're cutting,
          bulking, or just trying to understand what you're eating, seeing
          progress clearly is what keeps you going. Good tracking should be
          effortless, and it should be free to start.
        </p>

        <p>
          So log is food logging that speaks your language. Type the meal, get
          the numbers, and get on with your day.
        </p>

        <p>log is operated by Frisby</p>

        <p>
          If you like log, take a look at my other projects:
          <a href="#" class="about-link" @click.prevent>Notely</a>.
        </p>
      </article>
    </main>

    <SiteFooter @navigate="emit('navigate', $event)" />
  </div>
</template>

<style scoped>
.about-page {
  min-height: 100vh;
  background: var(--bg);
  color: #fff;
}

/* ---------------------------------------------------------------- header */

.about-header {
  width: 100%;
  max-width: calc(var(--container) + 2 * var(--gutter));
  margin-inline: auto;
  padding: clamp(20px, 3vw, 36px) var(--gutter) 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.about-header__left {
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
  transition: color 0.15s ease;
}

.nav a:hover,
.nav a.is-active {
  color: #fff;
}

.about-header__cta {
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

.about-header__cta:hover {
  filter: brightness(1.06);
  transform: translateY(-1px);
}

.about-header__apple {
  width: 13px;
  height: 16px;
  fill: currentColor;
}

/* ------------------------------------------------------------------ main */

.about-main {
  width: 100%;
  max-width: calc(1080px + 2 * var(--gutter));
  margin-inline: auto;
  padding: clamp(44px, 6.5vw, 88px) var(--gutter) clamp(48px, 7vw, 84px);
}

.about-title {
  margin: 0;
  font-size: clamp(32px, 4.4vw, 52px);
  line-height: 1.08;
  font-weight: 900;
  letter-spacing: -0.025em;
  color: #fff;
}

.about-subtitle {
  margin: 14px 0 0;
  font-size: clamp(14px, 1.2vw, 16px);
  color: #b4b4bc;
}

/* ------------------------------------------------------------------ card */

.about-card {
  margin-top: clamp(28px, 4vw, 44px);
  padding: clamp(28px, 4.5vw, 48px) clamp(24px, 4.5vw, 52px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: clamp(18px, 2vw, 24px);
  background: #121217;
}

.about-card__heading {
  margin: 0 0 24px;
  font-size: clamp(26px, 3vw, 38px);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #fff;
}

.about-card p {
  max-width: 780px;
  margin: 0 0 20px;
  font-size: clamp(15px, 1.45vw, 19px);
  line-height: 1.55;
  color: rgba(255, 255, 255, 0.9);
}

.about-card p:last-child {
  margin-bottom: 0;
}

.about-link {
  color: #4da3ff;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: opacity 0.15s ease;
}

.about-link:hover {
  opacity: 0.8;
}

/* ------------------------------------------------------------ responsive */

@media (max-width: 600px) {
  .about-header {
    flex-wrap: wrap;
  }

  .about-header__left {
    gap: 18px;
  }
}
</style>
