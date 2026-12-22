<script setup lang="ts">
const emit = defineEmits<{
  navigate: [path: string]
}>()

const footerColumns = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '/#app' },
      { label: 'How it works', href: '/#how' },
      { label: 'Pricing', href: '/#faq' },
      { label: 'Guides', href: '/blog' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '#' },
      { label: 'Help and FAQ', href: '/#faq' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Terms of Service', href: '/legal' },
      { label: 'Privacy Policy', href: '/legal' },
      { label: 'Refund Policy', href: '/legal' },
      { label: 'Content Policy', href: '/legal' },
    ],
  },
]

const onFooterLink = (e: MouseEvent, href: string) => {
  if (href === '/blog' || href === '/about' || href === '/legal') {
    e.preventDefault()
    emit('navigate', href)
  } else if (href.startsWith('/#')) {
    e.preventDefault()
    emit('navigate', '/')
    const id = href.slice(2)
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    })
  }
}
</script>

<template>
  <footer class="site-footer" id="download">
    <div class="site-footer__shell">
      <!-- ------------------------------------------------------ cta top -->
      <div class="footer-cta">
        <div class="footer-cta__copy">
          <h2 class="footer-cta__title">
            Ready to take charge<br />of what you eat?
          </h2>
          <p class="footer-cta__lead">
            Type what you eat and log's AI instantly tracks calories, macros,
            and your daily goals.
          </p>
          <a class="footer-cta__btn" href="#">
            <svg
              class="footer-cta__apple"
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
        </div>

        <div class="footer-qr">
          <div class="footer-qr__code">
            <img src="/qr-code.png" alt="QR code to download log" />
          </div>
          <div class="footer-qr__meta">
            <p class="footer-qr__title">Scan with camera</p>
            <p class="footer-qr__sub">Quick direct install</p>
          </div>
        </div>
      </div>

      <!-- --------------------------------------------------- links body -->
      <div class="site-footer__links">
        <div class="site-footer__brand">
          <a
            href="/"
            aria-label="log — home"
            @click.prevent="emit('navigate', '/')"
          >
            <img src="/logo.svg" alt="log" width="56" height="28" />
          </a>
          <p class="site-footer__tagline">
            Food logging that speaks your language.<br />For health you can
            measure.
          </p>
        </div>

        <div class="site-footer__cols">
          <div
            v-for="col in footerColumns"
            :key="col.heading"
            class="site-footer__col"
          >
            <h4>{{ col.heading }}</h4>
            <ul>
              <li v-for="link in col.links" :key="link.label">
                <a
                  :href="link.href"
                  @click="onFooterLink($event, link.href)"
                >
                  {{ link.label }}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- --------------------------------------------------- bottom bar -->
      <div class="site-footer__bottom">
        <p class="site-footer__copy">&copy; 2026 log. All rights reserved.</p>
        <div class="site-footer__social">
          <a href="mailto:support.log.app@gmail.com" class="site-footer__email">
            support.log.app@gmail.com
          </a>
          <a href="#" class="social-icon" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href="#" class="social-icon" aria-label="TikTok">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  padding: clamp(40px, 6vw, 80px) var(--gutter) clamp(24px, 3vw, 40px);
}

.site-footer__shell {
  width: 100%;
  max-width: var(--container);
  margin-inline: auto;
  padding: clamp(40px, 6vw, 76px) clamp(24px, 5vw, 72px) clamp(28px, 3.5vw, 40px);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: clamp(28px, 4vw, 56px);
  background:
    radial-gradient(120% 80% at 15% 0%, rgba(255, 212, 59, 0.06), transparent 55%),
    linear-gradient(180deg, #1b1b20 0%, #121215 60%, #0f0f12 100%);
}

/* -------------------------------------------------------------- cta top */

.footer-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(32px, 5vw, 64px);
  padding-bottom: clamp(40px, 5.5vw, 68px);
  border-bottom: 1px solid var(--line);
}

.footer-cta__copy {
  max-width: 620px;
}

.footer-cta__title {
  margin: 0;
  font-size: clamp(30px, 4.4vw, 62px);
  line-height: 1.06;
  font-weight: 900;
  letter-spacing: -0.025em;
  color: #fff;
}

.footer-cta__lead {
  max-width: 460px;
  margin: 18px 0 0;
  font-size: clamp(15px, 1.3vw, 18px);
  line-height: 1.5;
  color: var(--muted);
}

.footer-cta__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  height: clamp(48px, 4vw, 56px);
  margin-top: clamp(24px, 3vw, 32px);
  padding-inline: clamp(24px, 2.6vw, 34px);
  border-radius: 999px;
  background: var(--accent);
  color: #121212;
  font-size: clamp(15px, 1.2vw, 17px);
  font-weight: 700;
  transition:
    filter 0.15s ease,
    transform 0.15s ease;
}

.footer-cta__btn:hover {
  filter: brightness(1.06);
  transform: translateY(-1px);
}

.footer-cta__apple {
  flex: none;
  width: 17px;
  height: 21px;
  fill: currentColor;
}

/* --------------------------------------------------------------- qr box */

.footer-qr {
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 28px;
  background: rgba(13, 13, 15, 0.72);
  text-align: center;
}

.footer-qr__code {
  width: clamp(136px, 12vw, 168px);
  aspect-ratio: 1;
  padding: 10px;
  border-radius: 18px;
  background: #fff;
}

.footer-qr__code img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.footer-qr__meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.footer-qr__title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
}

.footer-qr__sub {
  margin: 0;
  font-size: 12px;
  color: var(--muted);
}

/* ----------------------------------------------------------- links body */

.site-footer__links {
  display: flex;
  justify-content: space-between;
  gap: clamp(32px, 5vw, 56px);
  padding: clamp(36px, 4.5vw, 56px) 0 clamp(32px, 4vw, 48px);
  flex-wrap: wrap;
}

.site-footer__brand {
  max-width: 280px;
}

.site-footer__brand img {
  width: 52px;
  height: auto;
}

.site-footer__tagline {
  margin: 16px 0 0;
  font-size: 14px;
  line-height: 1.5;
  color: var(--muted);
}

.site-footer__cols {
  display: grid;
  grid-template-columns: repeat(3, minmax(110px, 160px));
  gap: clamp(24px, 4vw, 56px);
}

.site-footer__col h4 {
  margin: 0 0 16px;
  font-size: 13px;
  font-weight: 600;
  color: #fff;
}

.site-footer__col ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.site-footer__col a {
  font-size: 13px;
  color: var(--muted);
  transition: color 0.15s ease;
}

.site-footer__col a:hover {
  color: #fff;
}

/* ----------------------------------------------------------- bottom bar */

.site-footer__bottom {
  padding-top: 24px;
  border-top: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.site-footer__copy {
  margin: 0;
  font-size: 12px;
  color: #6e6e78;
}

.site-footer__social {
  display: flex;
  align-items: center;
  gap: 14px;
}

.site-footer__email {
  font-size: 12px;
  color: #6e6e78;
  transition: color 0.15s ease;
}

.site-footer__email:hover {
  color: #fff;
}

.social-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 50%;
  color: #9a9aa4;
  transition:
    color 0.15s ease,
    border-color 0.15s ease;
}

.social-icon:hover {
  color: #fff;
  border-color: rgba(255, 255, 255, 0.3);
}

.social-icon svg {
  width: 15px;
  height: 15px;
}

/* ----------------------------------------------------------- responsive */

@media (max-width: 860px) {
  .footer-cta {
    flex-direction: column;
    align-items: flex-start;
  }

  .footer-qr {
    flex-direction: row;
    padding: 12px 18px 12px 12px;
    border-radius: 22px;
    text-align: left;
  }

  .footer-qr__code {
    width: 84px;
    padding: 6px;
    border-radius: 12px;
  }
}

@media (max-width: 600px) {
  .site-footer {
    padding-inline: 12px;
  }

  .footer-cta__btn {
    width: 100%;
    max-width: 280px;
  }

  .site-footer__cols {
    grid-template-columns: repeat(2, minmax(120px, 1fr));
    width: 100%;
  }
}
</style>
