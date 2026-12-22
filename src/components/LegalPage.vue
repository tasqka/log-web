<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import SiteFooter from './SiteFooter.vue'

const emit = defineEmits<{
  navigate: [path: string]
}>()

interface LegalSection {
  id: string
  heading: string
  blocks: Array<
    | { type: 'p'; text: string }
    | { type: 'ul'; items: string[] }
  >
}

interface LegalDoc {
  key: string
  label: string
  title: string
  meta: string
  sections: LegalSection[]
  revisions: string[]
}

const stripRtf = (input: string): string => {
  let out = ''
  let i = 0
  let depth = 0
  let skipDepth = -1
  const skipGroups = new Set([
    'fonttbl',
    'colortbl',
    'stylesheet',
    'info',
    'expandedcolortbl',
    'listtable',
    'listoverridetable',
    'pict',
    'object',
  ])

  while (i < input.length) {
    const ch = input[i]
    if (ch === '{') {
      depth++
      const rest = input.slice(i + 1, i + 32)
      const m = rest.match(/^\\\*?\\?([a-zA-Z]+)/)
      if (skipDepth === -1 && m && skipGroups.has(m[1] ?? '')) {
        skipDepth = depth
      }
      if (skipDepth === -1 && rest.startsWith('\\*')) {
        skipDepth = depth
      }
      i++
      continue
    }
    if (ch === '}') {
      if (depth === skipDepth) skipDepth = -1
      depth = Math.max(0, depth - 1)
      i++
      continue
    }
    if (skipDepth !== -1) {
      i++
      continue
    }
    if (ch === '\\') {
      const next = input[i + 1]
      if (next === '\\' || next === '{' || next === '}') {
        out += next
        i += 2
        continue
      }
      if (next === '\n' || next === '\r') {
        out += '\n'
        i += 2
        continue
      }
      if (next === "'") {
        const hex = input.slice(i + 2, i + 4)
        const code = parseInt(hex, 16)
        if (!Number.isNaN(code)) out += String.fromCharCode(code)
        i += 4
        continue
      }
      const ctrl = input.slice(i + 1).match(/^([a-zA-Z]+)(-?\d+)? ?/)
      if (ctrl) {
        const word = ctrl[1]
        const num = ctrl[2]
        if (word === 'par' || word === 'line') out += '\n'
        else if (word === 'tab') out += '  '
        else if (word === 'u' && num !== undefined) {
          const code = parseInt(num, 10)
          out += String.fromCharCode(code < 0 ? code + 65536 : code)
          // skip replacement char (usually '?')
          i += 1 + ctrl[0].length + 1
          continue
        }
        i += 1 + ctrl[0].length
        continue
      }
      i++
      continue
    }
    if (ch !== '\r' && ch !== '\n') {
      out += ch
    }
    i++
  }

  return out
}

const formatLabel = (filePath: string): string => {
  const fileName = filePath.split('/').pop() ?? filePath
  return fileName.replace(/\.(txt|rtf)$/i, '')
}

const slugify = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const parseDocument = (filePath: string, raw: string): LegalDoc => {
  const isRtf = /\.rtf$/i.test(filePath)
  const text = (isRtf ? stripRtf(raw) : raw).replace(/\r\n/g, '\n')
  const lines = text.split('\n').map((l) => l.trim())

  const label = formatLabel(filePath)
  let title = `log ${label}`
  let meta = ''
  const revisions: string[] = []
  const sections: LegalSection[] = []

  let current: LegalSection | null = null
  let inRevisions = false
  let pendingList: string[] | null = null
  let titleConsumed = false

  const flushList = () => {
    if (pendingList && pendingList.length && current) {
      current.blocks.push({ type: 'ul', items: pendingList })
    }
    pendingList = null
  }

  const ensureSection = (heading: string) => {
    flushList()
    const id = slugify(heading) || `section-${sections.length + 1}`
    current = { id, heading, blocks: [] }
    sections.push(current)
  }

  for (const line of lines) {
    if (!line) {
      flushList()
      continue
    }

    if (!titleConsumed) {
      title = line
      titleConsumed = true
      continue
    }

    if (!meta && /^(effective|last revised|updated)\s*:/i.test(line)) {
      meta = line
      continue
    }

    if (/^revisions\s*:?$/i.test(line)) {
      flushList()
      inRevisions = true
      continue
    }

    if (inRevisions) {
      const cleaned = line.replace(/^[-•*]\s*/, '').trim()
      if (cleaned) revisions.push(cleaned)
      continue
    }

    if (line.startsWith('## ')) {
      ensureSection(line.slice(3).trim())
      continue
    }

    if (/^[-•*]\s+/.test(line)) {
      if (!current) ensureSection('Overview')
      if (!pendingList) pendingList = []
      pendingList.push(line.replace(/^[-•*]\s+/, '').trim())
      continue
    }

    flushList()
    if (!current) ensureSection('Overview')
    current!.blocks.push({ type: 'p', text: line })
  }

  flushList()

  if (!revisions.length && meta) {
    const dateMatch = meta.match(/Last Revised:\s*([^.]+)/i) ?? meta.match(/Effective:\s*([^.]+)/i)
    if (dateMatch?.[1]) revisions.push(dateMatch[1].trim())
  }

  return {
    key: filePath,
    label,
    title,
    meta,
    sections,
    revisions,
  }
}

// Automatically discovers every .txt and .rtf file placed inside src/legal/
const rawModules = import.meta.glob<string>('../legal/*.{txt,rtf}', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const docs = computed<LegalDoc[]>(() => {
  const entries = Object.entries(rawModules).sort(([a], [b]) => {
    const aPriv = a.toLowerCase().includes('privacy') ? 0 : 1
    const bPriv = b.toLowerCase().includes('privacy') ? 0 : 1
    if (aPriv !== bPriv) return aPriv - bPriv
    return a.localeCompare(b)
  })
  return entries.map(([path, raw]) => parseDocument(path, raw))
})

interface LanguageOption {
  code: string
  label: string
  dir?: 'rtl' | 'ltr'
}

const languages: LanguageOption[] = [
  { code: 'en', label: 'English (US)' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' },
  { code: 'it', label: 'Italiano' },
  { code: 'pt', label: 'Português' },
  { code: 'zh-CN', label: '中文 (简体)' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
]

const uiLabels: Record<string, { jumpTo: string; revisions: string; translating: string; error: string }> = {
  en: { jumpTo: 'Jump to', revisions: 'Revisions', translating: 'Translating…', error: 'Auto-translation is currently unavailable. Showing original English text.' },
  ar: { jumpTo: 'انتقل إلى', revisions: 'المراجعات', translating: 'جارٍ الترجمة…', error: 'الترجمة التلقائية غير متاحة حالياً. يتم عرض النص الإنجليزي الأصلي.' },
  es: { jumpTo: 'Ir a', revisions: 'Revisiones', translating: 'Traduciendo…', error: 'La traducción automática no está disponible. Mostrando el texto original en inglés.' },
  fr: { jumpTo: 'Aller à', revisions: 'Révisions', translating: 'Traduction…', error: 'La traduction automatique est indisponible. Affichage du texte original en anglais.' },
  de: { jumpTo: 'Springe zu', revisions: 'Änderungen', translating: 'Übersetzen…', error: 'Automatische Übersetzung derzeit nicht verfügbar. Englischer Originaltext wird angezeigt.' },
  it: { jumpTo: 'Vai a', revisions: 'Revisioni', translating: 'Traduzione…', error: 'Traduzione automatica non disponibile. Viene mostrato il testo originale in inglese.' },
  pt: { jumpTo: 'Ir para', revisions: 'Revisões', translating: 'Traduzindo…', error: 'Tradução automática indisponível. Exibindo o texto original em inglês.' },
  'zh-CN': { jumpTo: '跳转至', revisions: '修订记录', translating: '正在翻译…', error: '自动翻译暂时不可用，当前显示英文原文。' },
  ja: { jumpTo: '目次', revisions: '改訂履歴', translating: '翻訳中…', error: '自動翻訳は現在利用できません。英語の原文を表示しています。' },
  ko: { jumpTo: '바로가기', revisions: '개정 이력', translating: '번역 중…', error: '자동 번역을 사용할 수 없습니다. 영어 원문을 표시합니다.' },
}

const selectedKey = ref(docs.value[0]?.key ?? '')
const selectedLang = ref('en')
const isTranslating = ref(false)
const translateError = ref(false)
const translatedDoc = ref<LegalDoc | null>(null)
const translationCache = new Map<string, LegalDoc>()

const currentLangMeta = computed(
  () => languages.find((l) => l.code === selectedLang.value) ?? languages[0]!,
)
const labels = computed(
  () => uiLabels[selectedLang.value] ?? uiLabels.en!,
)

const sourceDoc = computed<LegalDoc | undefined>(
  () => docs.value.find((d) => d.key === selectedKey.value) ?? docs.value[0],
)

const activeDoc = computed<LegalDoc | undefined>(() =>
  selectedLang.value === 'en' ? sourceDoc.value : translatedDoc.value ?? sourceDoc.value,
)

const hashString = (str: string): string => {
  let h = 5381
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) + h) ^ str.charCodeAt(i)
  }
  return (h >>> 0).toString(36)
}

const fetchTranslationChunk = async (text: string, targetLang: string): Promise<string> => {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
    targetLang,
  )}&dt=t&q=${encodeURIComponent(text)}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = (await res.json()) as unknown[]
  const segments = data[0] as Array<[string, ...unknown[]]> | undefined
  if (!Array.isArray(segments)) throw new Error('Unexpected translation response')
  return segments.map((s) => s[0] ?? '').join('')
}

const translateBatch = async (strings: string[], targetLang: string): Promise<string[]> => {
  const SEP = '\n[[[__SEP__]]]\n'
  const MAX_LEN = 2600
  const results: string[] = []
  let chunk: string[] = []
  let chunkLen = 0

  const flush = async () => {
    if (!chunk.length) return
    const joined = chunk.join(SEP)
    const translated = await fetchTranslationChunk(joined, targetLang)
    const parts = translated.split(/\s*\[\[\[\s*__SEP__\s*\]\]\]\s*/g)
    if (parts.length === chunk.length) {
      results.push(...parts.map((p) => p.trim()))
    } else {
      // Fallback: translate item-by-item if separator got altered
      for (const item of chunk) {
        results.push(await fetchTranslationChunk(item, targetLang))
      }
    }
    chunk = []
    chunkLen = 0
  }

  for (const s of strings) {
    if (chunk.length && chunkLen + s.length + SEP.length > MAX_LEN) {
      await flush()
    }
    chunk.push(s)
    chunkLen += s.length + SEP.length
  }
  await flush()
  return results
}

let translateRunId = 0

const runTranslation = async () => {
  const doc = sourceDoc.value
  const lang = selectedLang.value
  translateError.value = false

  if (!doc || lang === 'en') {
    isTranslating.value = false
    translatedDoc.value = null
    return
  }

  const cacheKey = `log-legal-tx:${lang}:${doc.key}:${hashString(JSON.stringify(doc))}`
  const memHit = translationCache.get(cacheKey)
  if (memHit) {
    translatedDoc.value = memHit
    isTranslating.value = false
    return
  }
  try {
    const stored = localStorage.getItem(cacheKey)
    if (stored) {
      const parsed = JSON.parse(stored) as LegalDoc
      translationCache.set(cacheKey, parsed)
      translatedDoc.value = parsed
      isTranslating.value = false
      return
    }
  } catch {
    // ignore storage errors
  }

  const runId = ++translateRunId
  isTranslating.value = true
  try {
    const strings: string[] = [doc.title]
    if (doc.meta) strings.push(doc.meta)
    for (const sec of doc.sections) {
      strings.push(sec.heading)
      for (const b of sec.blocks) {
        if (b.type === 'p') strings.push(b.text)
        else strings.push(...b.items)
      }
    }
    for (const rev of doc.revisions) strings.push(rev)

    const out = await translateBatch(strings, lang)
    if (runId !== translateRunId) return

    let idx = 0
    const take = () => out[idx++] ?? strings[idx - 1] ?? ''
    const title = take()
    const meta = doc.meta ? take() : ''
    const sections: LegalSection[] = doc.sections.map((sec) => ({
      id: sec.id,
      heading: take(),
      blocks: sec.blocks.map((b) =>
        b.type === 'p'
          ? { type: 'p', text: take() }
          : { type: 'ul', items: b.items.map(() => take()) },
      ),
    }))
    const revisions = doc.revisions.map(() => take())

    const result: LegalDoc = {
      key: doc.key,
      label: doc.label,
      title,
      meta,
      sections,
      revisions,
    }
    translationCache.set(cacheKey, result)
    try {
      localStorage.setItem(cacheKey, JSON.stringify(result))
    } catch {
      // ignore quota errors
    }
    translatedDoc.value = result
  } catch {
    if (runId !== translateRunId) return
    translateError.value = true
    translatedDoc.value = null
  } finally {
    if (runId === translateRunId) {
      isTranslating.value = false
    }
  }
}

const activeSectionId = ref('')
let rafId = 0

const updateActiveSection = () => {
  rafId = 0
  const sections = activeDoc.value?.sections
  if (!sections?.length) {
    activeSectionId.value = ''
    return
  }

  // If scrolled to the very bottom, highlight the last section
  const nearBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 24
  if (nearBottom) {
    activeSectionId.value = sections[sections.length - 1]!.id
    return
  }

  const offset = 150
  let current = sections[0]!.id
  for (const sec of sections) {
    const el = document.getElementById(sec.id)
    if (!el) continue
    if (el.getBoundingClientRect().top <= offset) {
      current = sec.id
    } else {
      break
    }
  }
  activeSectionId.value = current
}

const onScroll = () => {
  if (!rafId) rafId = requestAnimationFrame(updateActiveSection)
}

const jumpTo = (id: string) => {
  activeSectionId.value = id
  const el = document.getElementById(id)
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY - 88
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}

watch([selectedKey, selectedLang], async () => {
  await runTranslation()
  await nextTick()
  updateActiveSection()
})

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  updateActiveSection()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
  <div class="legal-page">
    <!-- ------------------------------------------------------------ header -->
    <header class="legal-header">
      <div class="legal-header__inner">
        <div class="legal-header__left">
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
            <a href="/about" @click.prevent="emit('navigate', '/about')">About</a>
            <a
              href="/legal"
              class="is-active"
              aria-current="page"
              @click.prevent="emit('navigate', '/legal')"
            >
              Legal
            </a>
          </nav>
        </div>

        <a class="legal-header__cta" href="#download">
          <svg
            class="legal-header__apple"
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
    </header>

    <!-- -------------------------------------------------------------- body -->
    <main class="legal-main">
      <!-- centered pill selectors -->
      <div class="legal-controls">
        <label class="legal-select-wrap">
          <span class="sr-only">Select legal document</span>
          <select v-model="selectedKey" class="legal-select">
            <option v-for="doc in docs" :key="doc.key" :value="doc.key">
              {{ doc.label }}
            </option>
          </select>
          <svg
            class="legal-select__chevron"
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
        </label>

        <label class="legal-select-wrap">
          <span class="sr-only">Select language</span>
          <select v-model="selectedLang" class="legal-select">
            <option v-for="lang in languages" :key="lang.code" :value="lang.code">
              {{ lang.label }}
            </option>
          </select>
          <svg
            class="legal-select__chevron"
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
        </label>
      </div>

      <p v-if="isTranslating" class="legal-status" role="status">
        {{ labels.translating }}
      </p>
      <p v-else-if="translateError" class="legal-status legal-status--error" role="alert">
        {{ labels.error }}
      </p>

      <div
        v-if="activeDoc"
        class="legal-layout"
        :dir="currentLangMeta.dir ?? 'ltr'"
      >
        <!-- left sidebar -->
        <aside class="legal-sidebar" aria-label="Document navigation">
          <div class="legal-toc">
            <h2 class="legal-sidebar__heading">{{ labels.jumpTo }}</h2>
            <ul>
              <li v-for="sec in activeDoc.sections" :key="sec.id">
                <a
                  :href="'#' + sec.id"
                  :class="{ 'is-active': activeSectionId === sec.id }"
                  @click.prevent="jumpTo(sec.id)"
                >
                  {{ sec.heading }}
                </a>
              </li>
            </ul>
          </div>
        </aside>

        <!-- right document -->
        <article class="legal-doc">
          <h1 class="legal-doc__title">{{ activeDoc.title }}</h1>
          <p v-if="activeDoc.meta" class="legal-doc__meta">
            {{ activeDoc.meta }}
          </p>

          <section
            v-for="sec in activeDoc.sections"
            :id="sec.id"
            :key="sec.id"
            class="legal-section"
          >
            <h2 class="legal-section__heading">{{ sec.heading }}</h2>
            <template v-for="(block, bi) in sec.blocks" :key="bi">
              <p v-if="block.type === 'p'" class="legal-section__p">
                {{ block.text }}
              </p>
              <ul v-else class="legal-section__ul">
                <li v-for="item in block.items" :key="item">
                  {{ item }}
                </li>
              </ul>
            </template>
          </section>
        </article>
      </div>
    </main>

    <SiteFooter @navigate="emit('navigate', $event)" />
  </div>
</template>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}

.legal-page {
  min-height: 100vh;
  background: var(--bg);
  color: #fff;
}

/* ---------------------------------------------------------------- header */

.legal-header {
  border-bottom: 1px solid rgba(255, 255, 255, 0.14);
}

.legal-header__inner {
  width: 100%;
  max-width: calc(var(--container) + 2 * var(--gutter));
  margin-inline: auto;
  padding: clamp(18px, 2.5vw, 28px) var(--gutter);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.legal-header__left {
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
  color: rgba(255, 255, 255, 0.8);
  transition: color 0.15s ease;
}

.nav a:hover,
.nav a.is-active {
  color: #fff;
}

.legal-header__cta {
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

.legal-header__cta:hover {
  filter: brightness(1.06);
  transform: translateY(-1px);
}

.legal-header__apple {
  width: 13px;
  height: 16px;
  fill: currentColor;
}

/* ------------------------------------------------------------------ main */

.legal-main {
  width: 100%;
  max-width: calc(1120px + 2 * var(--gutter));
  margin-inline: auto;
  padding: clamp(28px, 4vw, 44px) var(--gutter) clamp(56px, 8vw, 96px);
}

/* -------------------------------------------------------- pill selectors */

.legal-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: clamp(36px, 5vw, 56px);
}

.legal-select-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.legal-select {
  appearance: none;
  -webkit-appearance: none;
  height: 44px;
  padding: 0 40px 0 20px;
  border: 0;
  border-radius: 999px;
  background: #f5f5f7;
  color: #121214;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: filter 0.15s ease;
}

.legal-select:hover {
  filter: brightness(0.95);
}

.legal-select__chevron {
  position: absolute;
  right: 16px;
  width: 14px;
  height: 14px;
  color: #121214;
  pointer-events: none;
}

.legal-status {
  margin: -24px auto 28px;
  text-align: center;
  font-size: 13px;
  color: var(--accent);
}

.legal-status--error {
  color: #f87171;
}

/* ---------------------------------------------------------------- layout */

.legal-layout {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  align-items: start;
  gap: clamp(32px, 5vw, 68px);
}

/* --------------------------------------------------------------- sidebar */

.legal-sidebar {
  position: sticky;
  top: 88px;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.legal-sidebar__heading {
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 700;
  color: #fff;
}

.legal-sidebar ul {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.legal-sidebar li::marker {
  color: rgba(255, 255, 255, 0.55);
}

.legal-sidebar a {
  font-size: 14px;
  line-height: 1.4;
  color: #6ca6ff;
  transition: opacity 0.15s ease;
}

.legal-sidebar a:hover {
  text-decoration: underline;
}

.legal-sidebar a.is-active {
  color: var(--accent);
}

/* -------------------------------------------------------------- document */

.legal-doc {
  max-width: 720px;
}

.legal-doc__title {
  margin: 0;
  font-size: clamp(28px, 3.6vw, 40px);
  line-height: 1.15;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: #b8b8c2;
}

.legal-doc__meta {
  margin: 12px 0 0;
  font-size: 14px;
  color: #c4c4ce;
}

.legal-section {
  margin-top: 32px;
  scroll-margin-top: 88px;
}

.legal-section__heading {
  margin: 0 0 14px;
  font-size: clamp(20px, 2.2vw, 24px);
  line-height: 1.25;
  font-weight: 500;
  color: #c2c2cc;
}

.legal-section__p {
  margin: 0 0 14px;
  font-size: 15px;
  line-height: 1.65;
  color: #d4d4dc;
}

.legal-section__ul {
  margin: 0 0 16px;
  padding-left: 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.legal-section__ul li {
  font-size: 15px;
  line-height: 1.6;
  color: #d4d4dc;
}

/* ------------------------------------------------------------ responsive */

@media (max-width: 860px) {
  .legal-layout {
    grid-template-columns: 1fr;
    gap: 36px;
  }

  .legal-sidebar {
    position: static;
    padding-bottom: 24px;
    border-bottom: 1px solid var(--line);
  }
}

@media (max-width: 600px) {
  .legal-header__inner {
    flex-wrap: wrap;
  }

  .legal-header__left {
    gap: 18px;
  }

  .legal-controls {
    justify-content: flex-start;
  }
}
</style>
