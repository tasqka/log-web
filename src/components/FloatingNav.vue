<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'

const props = defineProps<{
  currentPath: string
}>()

const emit = defineEmits<{
  navigate: [path: string]
}>()

const isVisible = ref(false)
const isOpen = ref(false)
const rootEl = ref<HTMLElement | null>(null)

const SCROLL_THRESHOLD = 110
let lastScrollY = 0

const updateVisibility = () => {
  const y = Math.max(0, window.scrollY)
  const delta = y - lastScrollY

  if (y <= SCROLL_THRESHOLD) {
    isVisible.value = false
    isOpen.value = false
  } else if (delta > 4) {
    isVisible.value = true
  } else if (delta < -4) {
    isVisible.value = false
    isOpen.value = false
  }

  lastScrollY = y
}

const toggleMenu = () => {
  isOpen.value = !isOpen.value
}

const closeMenu = () => {
  isOpen.value = false
}

const goTo = (path: string) => {
  closeMenu()
  emit('navigate', path)
}

const backToTop = () => {
  closeMenu()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const onDocumentClick = (e: MouseEvent) => {
  if (!isOpen.value || !rootEl.value) return
  if (!rootEl.value.contains(e.target as Node)) {
    closeMenu()
  }
}

const onKeyDown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isOpen.value) {
    closeMenu()
  }
}

watch(
  () => props.currentPath,
  () => {
    closeMenu()
    updateVisibility()
  },
)

onMounted(() => {
  window.addEventListener('scroll', updateVisibility, { passive: true })
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeyDown)
  updateVisibility()
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateVisibility)
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeyDown)
})
</script>

<template>
  <div
    ref="rootEl"
    class="float-nav"
    :class="{ 'is-visible': isVisible, 'is-open': isOpen }"
    :aria-hidden="!isVisible"
  >
    <button
      type="button"
      class="float-nav__trigger"
      :aria-expanded="isOpen"
      aria-controls="float-nav-menu"
      aria-label="Open navigation menu"
      :tabindex="isVisible ? 0 : -1"
      @click="toggleMenu"
    >
      <img
        class="float-nav__logo"
        src="/logo.svg"
        alt="log"
        width="44"
        height="22"
      />
      <svg
        class="float-nav__chevron"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M4 6l4 4 4-4" />
      </svg>
    </button>

    <Transition name="float-drop">
      <div
        v-if="isOpen"
        id="float-nav-menu"
        class="float-nav__menu"
        role="menu"
        aria-label="Quick navigation"
      >
        <a
          href="/"
          class="float-nav__item"
          :class="{ 'is-active': currentPath === '/' }"
          role="menuitem"
          @click.prevent="goTo('/')"
        >
          Home
        </a>
        <a
          href="/blog"
          class="float-nav__item"
          :class="{ 'is-active': currentPath.startsWith('/blog') }"
          role="menuitem"
          @click.prevent="goTo('/blog')"
        >
          Blog
        </a>
        <a
          href="/about"
          class="float-nav__item"
          :class="{ 'is-active': currentPath === '/about' }"
          role="menuitem"
          @click.prevent="goTo('/about')"
        >
          About
        </a>
        <a
          href="/legal"
          class="float-nav__item"
          :class="{ 'is-active': currentPath === '/legal' }"
          role="menuitem"
          @click.prevent="goTo('/legal')"
        >
          Legal
        </a>

        <div class="float-nav__divider" role="separator"></div>

        <button
          type="button"
          class="float-nav__item float-nav__top"
          role="menuitem"
          @click="backToTop"
        >
          <svg
            class="float-nav__arrow"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" />
          </svg>
          <span>Back to top</span>
        </button>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.float-nav {
  position: fixed;
  top: 16px;
  left: 50%;
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translate(-50%, calc(-100% - 32px));
  pointer-events: none;
  will-change: transform;
  transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.float-nav.is-visible {
  transform: translate(-50%, 0);
  pointer-events: auto;
}

.float-nav__trigger {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 14px 0 16px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 999px;
  background: rgba(20, 20, 24, 0.82);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  box-shadow:
    0 12px 32px rgba(0, 0, 0, 0.45),
    0 1px 0 rgba(255, 255, 255, 0.05) inset;
  color: #fff;
  cursor: pointer;
  transition:
    background 0.18s ease,
    border-color 0.18s ease,
    transform 0.18s ease;
}

.float-nav__trigger:hover {
  background: rgba(30, 30, 36, 0.92);
  border-color: rgba(255, 255, 255, 0.22);
}

.float-nav__trigger:active {
  transform: scale(0.96);
}

.float-nav__logo {
  display: block;
  width: 44px;
  height: auto;
}

.float-nav__chevron {
  width: 14px;
  height: 14px;
  color: rgba(255, 255, 255, 0.72);
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.float-nav.is-open .float-nav__chevron {
  transform: rotate(180deg);
}

/* ------------------------------------------------------------- dropdown */

.float-nav__menu {
  margin-top: 10px;
  min-width: 196px;
  padding: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  background: rgba(20, 20, 24, 0.9);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  box-shadow:
    0 20px 48px rgba(0, 0, 0, 0.55),
    0 1px 0 rgba(255, 255, 255, 0.05) inset;
  display: flex;
  flex-direction: column;
  gap: 2px;
  transform-origin: top center;
}

.float-nav__item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 14px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  color: rgba(255, 255, 255, 0.86);
  font-size: 14px;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition:
    background 0.15s ease,
    color 0.15s ease;
}

.float-nav__item:hover {
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}

.float-nav__item.is-active {
  color: var(--accent);
}

.float-nav__divider {
  height: 1px;
  margin: 6px 8px;
  background: rgba(255, 255, 255, 0.08);
}

.float-nav__top {
  color: var(--accent);
  font-weight: 600;
}

.float-nav__top:hover {
  background: rgba(255, 212, 59, 0.12);
  color: var(--accent);
}

.float-nav__arrow {
  width: 14px;
  height: 14px;
  flex: none;
}

/* ----------------------------------------------------------- transition */

.float-drop-enter-active {
  transition:
    opacity 0.2s ease,
    transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}

.float-drop-leave-active {
  transition:
    opacity 0.14s ease,
    transform 0.16s ease;
}

.float-drop-enter-from,
.float-drop-leave-to {
  opacity: 0;
  transform: translateY(-8px) scale(0.95);
}

@media (prefers-reduced-motion: reduce) {
  .float-nav,
  .float-nav__chevron,
  .float-drop-enter-active,
  .float-drop-leave-active {
    transition: none;
  }
}
</style>
