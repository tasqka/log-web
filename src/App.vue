<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue'
import AboutPage from './components/AboutPage.vue'
import BlogArticle from './components/BlogArticle.vue'
import BlogPage from './components/BlogPage.vue'
import FloatingNav from './components/FloatingNav.vue'
import LegalPage from './components/LegalPage.vue'
import SiteFooter from './components/SiteFooter.vue'

const currentPath = ref(window.location.pathname)
const isBlog = () => currentPath.value === '/blog'
const isPost = () => currentPath.value.startsWith('/blog/')
const postSlug = () => currentPath.value.slice('/blog/'.length)
const isAbout = () => currentPath.value === '/about'
const isLegal = () => currentPath.value === '/legal'
const isHome = () => !isBlog() && !isPost() && !isAbout() && !isLegal()

let cleanupHome: (() => void) | null = null

const setupHomeObservers = () => {
  cleanupHome?.()
  cleanupHome = null

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          const el = e.target as HTMLElement
          el.classList.add('is-visible')
          if (el.dataset.faqIndex !== undefined) {
            faqVisible.value[Number(el.dataset.faqIndex)] = true
          }
          io.unobserve(e.target)
        }
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  )
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el))

  // scroll-driven active step for the "How it works" showcase
  const section = document.querySelector<HTMLElement>('.how')
  let raf = 0
  const update = () => {
    raf = 0
    if (!section) return
    const rect = section.getBoundingClientRect()
    const total = section.offsetHeight - window.innerHeight
    if (total <= 0) return
    const p = Math.min(Math.max(-rect.top / total, 0), 1)
    activeStep.value = p < 1 / 3 ? 0 : p < 2 / 3 ? 1 : 2
  }
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  update()

  cleanupHome = () => {
    io.disconnect()
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  }
}

const navigate = async (path: string) => {
  if (currentPath.value === path) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  window.history.pushState({}, '', path)
  currentPath.value = path
  await nextTick()
  // Scroll after the new view has mounted, and instantly so the CSS
  // `scroll-behavior: smooth` animation is not cancelled by the swap.
  window.scrollTo({ top: 0, behavior: 'instant' })
  if (isHome()) {
    setupHomeObservers()
  } else {
    cleanupHome?.()
    cleanupHome = null
  }
}

const onPopState = async () => {
  currentPath.value = window.location.pathname
  await nextTick()
  if (isHome()) {
    setupHomeObservers()
  } else {
    cleanupHome?.()
    cleanupHome = null
  }
}

const navLinks = ['Blog', 'About', 'Legal']

const steps = [
  {
    num: '01',
    title: 'Tell us about you',
    body: 'Answer a few quick questions about your body, activity, and goal so we can calculate your personalized daily targets.',
    img: '/how-1.png',
  },
  {
    num: '02',
    title: 'Type what you ate',
    body: 'Write it in plain words and our AI instantly estimates the calories and macros.',
    img: '/how-2.png',
  },
  {
    num: '03',
    title: 'Track your progress',
    body: 'Follow your streak, macro breakdown, and daily progress as healthy eating turns into a five-second habit.',
    img: '/how-3.png',
  },
]

const activeStep = ref(0)

const targetRows = [
  { label: 'Protein', sub: '568 kcal · 16%', color: '#fe5f5b' },
  { label: 'Carbohydrates', sub: '2000 kcal · 57%', color: '#4d9cff' },
  { label: 'Fats', sub: '954 kcal · 27%', color: '#a970ff' },
]

const nutrients = [
  { label: 'Calories', value: '1,593 / 2,856 kcal', pct: 55.6, color: '#ffd43b' },
  { label: 'Protein', value: '116g / 136g', pct: 85.5, color: '#ff5c5c' },
  { label: 'Carbohydrates', value: '152g / 385g', pct: 39.5, color: '#4d9cff' },
  { label: 'Fats', value: '65g / 86g', pct: 75, color: '#a970ff' },
]

const faqs = [
  {
    q: 'How does the AI food estimation work?',
    a: 'Just type or say what you ate the way you would tell a friend—like "2 eggs, a slice of sourdough with butter, and a latte." log identifies each item, estimates realistic portion sizes, and calculates calories, protein, carbs, and fats in seconds. If you want to be exact, include weights or brands and log uses those directly.',
  },
  {
    q: 'How accurate are the estimates?',
    a: 'For everyday meals and common ingredients, log typically lands very close to verified nutrition labels. Because home-cooked meals and restaurant dishes vary with oils, sauces, and portions, you can tap any entry to adjust the weight or macros—making it fast by default and as precise as you need.',
  },
  {
    q: 'Is my health data private?',
    a: 'Yes. Your food logs and goals are encrypted in transit and never sold to advertisers or data brokers. We only collect what is needed to calculate your targets and estimate meals, and you can export or delete your data anytime from the app settings.',
  },
  {
    q: 'What do I get with a subscription?',
    a: 'A subscription unlocks unlimited AI meal logging, full calorie and macro breakdowns, custom daily targets, streaks, reminders, and weekly progress summaries. You can start free to see how effortless logging feels before deciding to upgrade.',
  },
  {
    q: 'Does log work with Apple Health and Google Health Connect?',
    a: 'Yes. With your permission, log syncs nutrition data and reads key metrics like weight and workouts so everything stays up to date in one place. You are always in control and can change or revoke access anytime in your device settings.',
  },
  {
    q: 'How do I cancel or restore my subscription?',
    a: 'You can manage or cancel your subscription anytime directly in your App Store (iOS) or Google Play (Android) subscription settings—no emails or hoops required. Getting a new phone or reinstalling the app? Just tap "Restore Purchases" in settings to bring your plan right back.',
  },
]

const openFaq = ref(-1)
const faqVisible = ref(faqs.map(() => false))
const toggleFaq = (i: number) => {
  openFaq.value = openFaq.value === i ? -1 : i
}

onMounted(() => {
  window.addEventListener('popstate', onPopState)
  if (isHome()) {
    setupHomeObservers()
  }
})

onUnmounted(() => {
  window.removeEventListener('popstate', onPopState)
  cleanupHome?.()
})
</script>

<template>
  <FloatingNav :current-path="currentPath" @navigate="navigate" />

  <BlogPage v-if="isBlog()" @navigate="navigate" />

  <BlogArticle v-else-if="isPost()" :slug="postSlug()" @navigate="navigate" />

  <AboutPage v-else-if="isAbout()" @navigate="navigate" />

  <LegalPage v-else-if="isLegal()" @navigate="navigate" />

  <div v-else class="home">
    <div class="stage">
      <header class="header">
        <a
          class="brand"
          href="/"
          aria-label="log — home"
          @click.prevent="navigate('/')"
        >
          <img src="/logo.svg" alt="log" width="70" height="35" />
        </a>

        <nav class="nav" aria-label="Primary">
          <a
            v-for="link in navLinks"
            :key="link"
            :href="'/' + link.toLowerCase()"
            @click.prevent="navigate('/' + link.toLowerCase())"
          >
            {{ link }}
          </a>
        </nav>
      </header>

      <main class="hero">
        <div class="hero__copy">
          <h1 class="hero__title">Food logging that<br />speaks your language.</h1>

          <p class="hero__lead">
            Type what you eat and log's AI instantly tracks calories, macros, and
            your goals.
          </p>

          <a class="cta" href="#">
            <svg
              class="cta__apple"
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

          <p class="hero__tagline">For health you can measure.</p>
        </div>

        <img
          class="hero__phone"
          src="/phone-mockup.png"
          alt="The log app home screen: type what you eat and log's AI tracks it"
          width="803"
          height="1654"
        />
      </main>

      <a class="scroll-hint" href="#how">
        <span class="scroll-hint__arrow" aria-hidden="true">&#8595;</span>
        <span>See how it works</span>
      </a>
    </div>

    <!-- ------------------------------------------------------- how it works -->
    <section class="how" id="how">
      <div class="how__pin">
        <div class="how__inner">
          <h2 class="how__title">How it works</h2>

          <div class="how__body">
            <div class="how__phone">
              <img
                v-for="(s, i) in steps"
                :key="s.num"
                :src="s.img"
                :class="{ 'is-active': activeStep === i }"
                :alt="'log app screen for step ' + s.num + ': ' + s.title"
                width="803"
                height="1654"
              />
            </div>

            <ol class="how__steps">
              <li
                v-for="(s, i) in steps"
                :key="s.num"
                class="how__step"
                :class="{ 'is-active': activeStep === i }"
              >
                <span class="how__num">{{ s.num }}</span>
                <div class="how__text">
                  <h3>{{ s.title }}</h3>
                  <p>{{ s.body }}</p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
    <!-- ---------------------------------------------------- inside the app -->
    <section class="app" id="app">
      <div class="container">
        <h2 class="section-title reveal">Inside the app</h2>

        <div class="app__cards">
          <!-- edit daily targets -->
          <div class="app-card reveal">
            <div class="mock mock--targets">
              <div
                v-for="(r, i) in targetRows"
                :key="r.label"
                class="trow"
                :class="{ 'trow--divided': i < targetRows.length - 1 }"
              >
                <span class="trow__dot" :style="{ background: r.color }"></span>
                <span class="trow__lines">
                  <span class="trow__label">{{ r.label }}</span>
                  <span class="trow__sub">{{ r.sub }}</span>
                </span>
              </div>
            </div>
            <p class="app-card__caption app-card__caption--1">
              Edit daily targets
            </p>
          </div>

          <!-- nutrients widget -->
          <div class="app-card reveal">
            <div class="mock mock--widget">
              <p class="widget__title">Nutrients</p>
              <div v-for="n in nutrients" :key="n.label" class="wrow">
                <div class="wrow__head">
                  <span class="wrow__label">{{ n.label }}</span>
                  <span class="wrow__value">{{ n.value }}</span>
                </div>
                <div class="wrow__track">
                  <span
                    class="wrow__fill"
                    :style="{ width: n.pct + '%', background: n.color }"
                  ></span>
                </div>
              </div>
            </div>
            <p class="app-card__caption app-card__caption--2">
              Your nutrients at a glance
            </p>
          </div>

          <!-- reminder toggles -->
          <div class="app-card reveal">
            <div class="mock mock--toggles">
              <div class="tgrow">
                <span class="tgrow__label">Daily reminder</span>
                <span class="tg"><span class="tg__knob"></span></span>
              </div>
              <div class="tgrow">
                <span class="tgrow__label">Weekly Summary</span>
                <span class="tg"><span class="tg__knob"></span></span>
              </div>
            </div>
            <p class="app-card__caption app-card__caption--3">
              Reminders and summaries
            </p>
          </div>
        </div>

        <p class="and-more reveal">and more</p>
      </div>
    </section>

    <!-- --------------------------------------------------------------- faq -->
    <section class="faq" id="faq">
      <div class="container">
        <h2 class="section-title reveal">Frequently Asked Questions</h2>

        <ul class="faq__list">
          <li
            v-for="(f, i) in faqs"
            :key="f.q"
            class="faq__item reveal"
            :data-faq-index="i"
            :class="{ 'is-open': openFaq === i, 'is-visible': faqVisible[i] }"
          >
            <button
              class="faq__q"
              type="button"
              :aria-expanded="openFaq === i"
              @click="toggleFaq(i)"
            >
              <span
                class="faq__q-text"
                :class="{ 'faq__q-text--sm': i === 4 }"
                >{{ f.q }}</span
              >
              <svg
                class="faq__chevron"
                viewBox="0 0 22 38"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M3 3 L19 19 L3 35"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="4.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </button>
            <div v-show="openFaq === i" class="faq__a">
              <p>{{ f.a }}</p>
            </div>
          </li>
        </ul>
      </div>
    </section>

    <SiteFooter @navigate="navigate" />
  </div>
</template>

<style>
:root {
  --bg: #0d0d0f;
  --surface: #141417;
  --card: #1e1e1e;
  --heading: #f5f5f7;
  --muted: #9a9a9a;
  --accent: #ffd43b;
  --line: rgba(255, 255, 255, 0.08);
  --container: 1440px;
  --gutter: clamp(20px, 5vw, 80px);
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html,
body {
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  background: var(--bg);
  color: #fff;
  font-family: 'SF Pro', 'SF Pro Display', 'SF Pro Text', -apple-system, BlinkMacSystemFont, system-ui, 'Helvetica Neue', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

img {
  display: block;
  max-width: 100%;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font: inherit;
}

.home {
  position: relative;
  overflow-x: clip;
  background: var(--bg);
}

.container,
.header,
.hero,
.how__inner {
  width: 100%;
  max-width: calc(var(--container) + 2 * var(--gutter));
  margin-inline: auto;
  padding-inline: var(--gutter);
}

.section-title {
  margin: 0;
  font-size: clamp(32px, 4.8vw, 72px);
  line-height: 1.08;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: #fff;
}

/* ---------------------------------------------------------------- stage */

.stage {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100svh;
  background: var(--bg);
}

.flat .stage {
  min-height: 1080px;
}

/* ---------------------------------------------------------------- header */

.header {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: clamp(24px, 4vw, 60px);
  padding-top: clamp(24px, 4vw, 56px);
}

.brand {
  flex: none;
}

.brand img {
  width: clamp(44px, 4.5vw, 66px);
  height: auto;
}

.nav {
  display: flex;
  align-items: center;
  gap: clamp(20px, 3vw, 44px);
}

.nav a {
  font-size: clamp(15px, 1.4vw, 22px);
  line-height: 1;
  color: #fff;
  transition: opacity 0.15s ease;
}

.nav a:hover {
  opacity: 0.65;
}

/* ------------------------------------------------------------------ hero */

.hero {
  position: relative;
  z-index: 1;
  flex: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  align-items: center;
  gap: clamp(28px, 4vw, 64px);
  padding-top: clamp(28px, 4vh, 52px);
  padding-bottom: clamp(24px, 4vh, 48px);
}

.hero__copy {
  position: relative;
  z-index: 2;
}

.hero__title {
  margin: 0;
  font-size: clamp(32px, 4.2vw, 62px);
  line-height: 1.12;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--heading);
}

.hero__lead {
  max-width: 480px;
  margin: clamp(20px, 2.5vw, 40px) 0 0;
  font-size: clamp(16px, 1.45vw, 22px);
  line-height: 1.45;
  letter-spacing: -0.01em;
  color: #fff;
}

.cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-width: min(100%, 248px);
  height: clamp(48px, 3.8vw, 60px);
  margin-top: clamp(22px, 2.4vw, 34px);
  padding: 0 clamp(24px, 2.5vw, 38px);
  border-radius: 999px;
  background: var(--accent);
  color: #121212;
  font-size: clamp(15px, 1.2vw, 19px);
  font-weight: 600;
  transition:
    transform 0.15s ease,
    filter 0.15s ease;
}

.cta:hover {
  filter: brightness(1.06);
  transform: translateY(-1px);
}

.cta__apple {
  flex: none;
  width: clamp(16px, 1.3vw, 21px);
  height: auto;
  fill: currentColor;
}

.hero__tagline {
  margin: clamp(14px, 1.5vw, 20px) 0 0 6px;
  font-size: clamp(14px, 1.2vw, 19px);
  line-height: 1.2;
  color: var(--muted);
}

.hero__phone {
  justify-self: end;
  width: auto;
  height: auto;
  max-width: min(100%, 520px);
  max-height: calc(100svh - 175px);
  object-fit: contain;
  pointer-events: none;
}

/* ----------------------------------------------------------- scroll hint */

.scroll-hint {
  position: relative;
  z-index: 2;
  align-self: center;
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  margin: 0 auto clamp(20px, 3vh, 32px);
  font-size: clamp(12px, 1vw, 16px);
  letter-spacing: 0.14em;
  color: var(--muted);
  transition: color 0.15s ease;
}

.scroll-hint:hover {
  color: #fff;
}

/* ------------------------------------------------------- how it works */

.how {
  position: relative;
  height: 280vh;
  background: var(--bg);
}

.how__pin {
  position: sticky;
  top: 0;
  height: 100vh;
  height: 100svh;
  overflow: hidden;
  background: var(--bg);
}

.how__inner {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(20px, 4vh, 48px);
  padding-top: clamp(20px, 3vh, 44px);
  padding-bottom: clamp(20px, 3vh, 44px);
}

.how__title {
  margin: 0;
  font-size: clamp(32px, 4.8vw, 72px);
  line-height: 1.05;
  font-weight: 900;
  letter-spacing: -0.02em;
  color: #fff;
}

.how__body {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 0.7fr);
  align-items: center;
  gap: clamp(28px, 4vw, 72px);
  min-height: 0;
}

.how__steps {
  order: 1;
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: clamp(16px, 3.2vh, 40px);
}

.how__step {
  display: flex;
  align-items: flex-start;
  gap: clamp(16px, 2vw, 32px);
}

.how__num {
  flex: none;
  width: clamp(86px, 10vw, 168px);
  font-size: clamp(52px, 7.2vw, 124px);
  line-height: 0.92;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #3c404c;
  transition: color 0.45s ease;
}

.how__text {
  max-width: 620px;
}

.how__text h3 {
  margin: 0;
  font-size: clamp(24px, 3.1vw, 48px);
  line-height: 1.08;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #333740;
  transition: color 0.45s ease;
}

.how__text p {
  margin: clamp(6px, 1vh, 12px) 0 0;
  font-size: clamp(15px, 1.6vw, 25px);
  line-height: 1.38;
  color: #333740;
  transition: color 0.45s ease;
}

.how__step.is-active .how__num {
  color: #919392;
}

.how__step.is-active .how__text h3,
.how__step.is-active .how__text p {
  color: #fff;
}

.how__phone {
  order: 2;
  position: relative;
  justify-self: center;
  width: min(100%, 36vh, 380px);
  aspect-ratio: 803 / 1654;
}

.how__phone img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  opacity: 0;
  transition: opacity 0.5s ease;
}

.how__phone img.is-active {
  opacity: 1;
}

/* --------------------------------------------------- inside the app */

.app {
  position: relative;
  padding: clamp(64px, 9vw, 120px) 0 clamp(48px, 7vw, 96px);
}

.app__cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(20px, 3vw, 48px);
  margin-top: clamp(40px, 6vw, 80px);
}

.app-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(20px, 2.6vw, 34px);
  min-height: clamp(320px, 32vw, 480px);
  padding: clamp(24px, 2.8vw, 40px) clamp(18px, 2.2vw, 28px);
  background: var(--card);
  border-radius: clamp(24px, 2.5vw, 36px);
  overflow: hidden;
}

.app-card__caption {
  margin: 0;
  font-size: clamp(20px, 2.1vw, 34px);
  line-height: 1.18;
  font-weight: 400;
  text-align: center;
  color: #fff;
}

.mock {
  width: 100%;
  margin-block: auto;
}

/* card 1 — edit daily targets */

.mock--targets {
  max-width: 310px;
  display: flex;
  flex-direction: column;
  background: #292930;
  border-radius: 18px;
}

.trow {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: clamp(12px, 1.3vw, 16px) clamp(14px, 1.5vw, 20px);
}

.trow--divided::after {
  content: '';
  position: absolute;
  left: 10px;
  right: 10px;
  bottom: 0;
  height: 2px;
  background: #33333a;
}

.trow__dot {
  flex: none;
  width: 13px;
  height: 13px;
  border-radius: 50%;
}

.trow__lines {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.trow__label {
  font-size: clamp(14px, 1.1vw, 16px);
  line-height: 1.2;
  font-weight: 600;
  color: #fff;
}

.trow__sub {
  font-size: clamp(12px, 1vw, 14px);
  line-height: 1.2;
  color: rgb(161, 161, 170);
}

/* card 2 — nutrients widget */

.mock--widget {
  max-width: 340px;
  padding: clamp(14px, 1.4vw, 18px) clamp(14px, 1.5vw, 20px) clamp(16px, 1.6vw, 22px);
  background:
    radial-gradient(120% 90% at 85% 8%, rgba(255, 255, 255, 0.07), transparent 60%),
    #333336;
  border-radius: 22px;
}

.widget__title {
  margin: 0 0 4px;
  font-size: clamp(18px, 1.6vw, 24px);
  line-height: 1.2;
  font-weight: 700;
  text-align: center;
  color: #fff;
}

.wrow {
  margin-top: clamp(10px, 1vw, 14px);
}

.wrow__head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 4px 10px;
  line-height: 1.25;
}

.wrow__label {
  font-size: clamp(13px, 1vw, 15px);
  font-weight: 700;
  color: #fff;
}

.wrow__value {
  font-size: clamp(12px, 1vw, 15px);
  font-weight: 400;
  color: #a0a4ad;
}

.wrow__track {
  height: clamp(8px, 0.8vw, 11px);
  margin-top: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}

.wrow__fill {
  display: block;
  height: 100%;
  border-radius: 999px;
}

/* card 3 — reminder toggles */

.mock--toggles {
  max-width: 360px;
  display: flex;
  flex-direction: column;
  background: #1d1d21;
  border-radius: 16px;
  overflow: hidden;
}

.tgrow {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: clamp(14px, 1.4vw, 18px) clamp(14px, 1.5vw, 20px);
}

.tgrow + .tgrow::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: #292930;
}

.tgrow__label {
  font-size: clamp(14px, 1.2vw, 18px);
  line-height: 1.2;
  color: #fff;
}

.tg {
  position: relative;
  flex: none;
  width: 56px;
  height: 24px;
  border-radius: 999px;
  background: #5a5a60;
}

.tg__knob {
  position: absolute;
  top: 0;
  left: 0;
  width: 34px;
  height: 24px;
  border-radius: 999px;
  background: #fff;
}

/* and more */

.and-more {
  margin: clamp(20px, 2.5vw, 32px) 0 0;
  font-size: clamp(20px, 2.2vw, 30px);
  line-height: 1.2;
  font-weight: 400;
  text-align: center;
  color: var(--muted);
}

/* ---------------------------------------------------------------- faq */

.faq {
  position: relative;
  padding: clamp(56px, 8vw, 100px) 0 clamp(32px, 5vw, 56px);
}

.faq__list {
  display: flex;
  flex-direction: column;
  gap: clamp(16px, 2.2vw, 30px);
  margin: clamp(32px, 5vw, 60px) 0 0;
  padding: 0;
  list-style: none;
}

.faq__item {
  background: var(--card);
  border-radius: clamp(20px, 2.2vw, 28px);
  overflow: hidden;
}

.faq__q {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(16px, 3vw, 36px);
  width: 100%;
  min-height: clamp(72px, 8vw, 128px);
  padding: clamp(18px, 2vw, 26px) clamp(20px, 4vw, 56px);
  background: none;
  border: 0;
  color: #fff;
  text-align: left;
  cursor: pointer;
}

.faq__q-text {
  font-size: clamp(18px, 2.5vw, 38px);
  line-height: 1.22;
  font-weight: 400;
}

.faq__q-text--sm {
  font-size: clamp(17px, 2.2vw, 34px);
}

.faq__chevron {
  flex: none;
  width: clamp(12px, 1.2vw, 18px);
  height: auto;
  color: var(--heading);
  transition: transform 0.3s ease;
}

.faq__item.is-open .faq__chevron {
  transform: rotate(90deg);
}

.faq__a {
  padding: 0 clamp(20px, 4vw, 56px) clamp(20px, 3vw, 36px);
}

.faq__a p {
  max-width: 960px;
  margin: 0;
  font-size: clamp(15px, 1.4vw, 21px);
  line-height: 1.55;
  color: var(--muted);
}

/* ------------------------------------------------------- reveal on scroll */

.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition:
    opacity 0.7s cubic-bezier(0.2, 0.6, 0.2, 1),
    transform 0.7s cubic-bezier(0.2, 0.6, 0.2, 1);
}

.reveal.is-visible {
  opacity: 1;
  transform: none;
}

.app__cards .reveal:nth-child(2) {
  transition-delay: 0.1s;
}

.app__cards .reveal:nth-child(3) {
  transition-delay: 0.2s;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

/* ------------------------------------------------------------ responsive */

@media (max-width: 960px) {
  .stage {
    min-height: 0;
  }

  .hero {
    grid-template-columns: 1fr;
    gap: 40px;
    padding-top: 44px;
    padding-bottom: 32px;
  }

  .hero__lead {
    max-width: 560px;
  }

  .hero__phone {
    justify-self: center;
    width: min(76vw, 340px);
    max-width: 100%;
    max-height: none;
  }

  .scroll-hint {
    margin-bottom: 44px;
  }

  .how {
    height: auto;
  }

  .how__pin {
    position: static;
    height: auto;
    overflow: visible;
  }

  .how__inner {
    height: auto;
    padding-top: clamp(56px, 9vw, 88px);
    padding-bottom: clamp(40px, 6vw, 64px);
  }

  .how__body {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .how__phone {
    order: -1;
    top: auto;
    right: auto;
    width: min(68vw, 300px);
    margin-inline: auto;
  }

  .how__steps {
    order: 2;
    gap: 32px;
  }

  .how__num {
    width: clamp(68px, 16vw, 110px);
    font-size: clamp(44px, 11vw, 76px);
    color: #6e727c;
  }

  .how__text h3 {
    color: #fff;
  }

  .how__text p {
    color: #b5b5be;
  }

  .app__cards {
    grid-template-columns: 1fr;
    max-width: 420px;
    margin-inline: auto;
    gap: 28px;
  }

  .app-card {
    min-height: 0;
    aspect-ratio: auto;
    padding: 32px 24px;
  }

  .app-card__caption {
    font-size: clamp(24px, 6vw, 32px);
  }
}

@media (max-width: 520px) {
  .header {
    justify-content: space-between;
  }

  .nav {
    gap: 16px;
  }

  .hero__tagline {
    margin-left: 0;
  }

  .cta {
    width: 100%;
    max-width: 300px;
  }
}
</style>
