<template>
  <Teleport to="body">
    <dialog
      ref="modal"
      class="portfolio-modal palette"
      aria-label="Command palette"
      @close="onClose"
      @click.self="modal?.close()"
    >
      <div v-if="visible">
        <header>
          <Search :size="20" />
          <input
            ref="field"
            v-model="query"
            role="combobox"
            aria-label="Search portfolio"
            aria-controls="commands"
            aria-expanded="true"
            aria-autocomplete="list"
            :aria-activedescendant="results.length ? 'command-' + selected : undefined"
            placeholder="Search projects, tech or pages"
            autocomplete="off"
            @keydown.down.prevent="move(1)"
            @keydown.up.prevent="move(-1)"
            @keydown.enter.prevent="execute(results[selected])"
          />
          <button aria-label="Close search" @click="modal?.close()"><X :size="19" /></button>
        </header>
        <ul id="commands" role="listbox" aria-label="Results">
          <li
            v-for="(item, i) in results"
            :id="'command-' + i"
            :key="item.type + item.label"
            role="option"
            :aria-selected="selected === i"
            @click="execute(item)"
          >
            <img
              v-if="item.thumbnail"
              :src="item.thumbnail"
              loading="lazy"
              alt=""
              @error="handleImageError"
            />
            <span class="result-name"
              >{{ item.label }}
              <small v-if="item.tech">{{ item.tech.join(' · ') }}</small>
            </span>
            <small class="result-type"
              >{{ item.type }}
              <ArrowUpRight v-if="item.href" :size="14" aria-hidden="true" />
            </small>
          </li>
        </ul>
        <p role="status">
          {{
            notice ||
            (results.length
              ? '↑ ↓ to browse · Enter to open · Esc to close'
              : 'No results. Try “projects” or “email”.')
          }}
        </p>
      </div>
    </dialog>
  </Teleport>
</template>
<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, shallowRef, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Search, X, ArrowUpRight } from 'lucide-vue-next'
import { handleImageError, thumbSrc } from '@/utils/galleryImages.js'
import { technologyLabel } from '@/utils/projectSearch.js'
import { projects } from '@/data/projects.js'
import { pocs } from '@/data/pocs.js'
import { contactItems } from '@/data/contact.js'
import { labViews, studies } from '@/data/lab.js'
const emit = defineEmits(['opening'])
const router = useRouter()
const modal = ref(/** @type {HTMLDialogElement|null} */ (null))
const field = ref(/** @type {HTMLInputElement|null} */ (null))
const query = ref('')
const visible = ref(false)
const notice = ref('')
const selected = ref(0)
const pages = {
  Home: '/',
  'Featured projects': '/#projects',
  'Currently building': '/#building',
  'Engineering lab': '/lab',
  About: '/#about',
  'Engineering impact': '/#impact',
  Experience: '/#experience',
  Skills: '/#skills',
  'GitHub activity & stories': '/#github',
  'Open source': '/#opensource',
  'Portfolio stack': '/#portfolio-stack',
  Contact: '/#contact',
  Gallery: '/gallery',
  Creations: '/creations',
  Journey: '/blog'
}
const links = new Map(pocs.filter(p => p.link).map(p => [p.name, p.link]))
for (const p of projects) if (p.link) links.set(p.title, p.link)
/** @typedef {{label: string, type: string, to?: import('vue-router').RouteLocationRaw, copy?: string, href?: string | null, thumbnail?: string, tech?: string[]}} Command */
/** @type {Command[]} */
const items = [
  ...labViews.map(v => ({ label: v.label, to: '/lab?view=' + v.id, type: 'Lab' })),
  { label: 'Download résumé', type: 'PDF' },
  ...contactItems
    .filter(c => ['Email', 'LinkedIn', 'GitHub'].includes(c.label))
    .map(c => ({ label: 'Copy ' + c.label, copy: c.external ? c.href : c.value, type: 'Action' })),
  ...Object.entries(pages).map(([label, to]) => ({ label, to, type: 'Page' })),
  ...studies.map(s => ({
    label: s.title + ' architecture',
    to: '/lab?view=cases&project=' + s.id,
    type: 'Case study'
  })),
  ...Array.from(links, ([label, href]) => ({ label, href, type: 'Project' }))
]
const normalize = text =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f\s]/g, '')
    .toLowerCase()
const gallery = shallowRef(/** @type {typeof import('@/data/gallery.js').galleryProjects} */ ([]))
const screenshotItems = computed(() =>
  gallery.value.map(project => ({
    label: project.name,
    type: 'Screenshots',
    thumbnail: thumbSrc(project.thumbnail),
    tech: project.tech.map(technologyLabel),
    to: { path: '/gallery', query: { project: project.id, image: '1' } }
  }))
)
/** @type {import('vue').ComputedRef<Command[]>} */
const results = computed(() => {
  const term = normalize(query.value)
  const technology = normalize(technologyLabel(query.value.trim()))
  if (!term) return items
  const actions = items.filter(item => normalize(item.label + ' ' + item.type).includes(term))
  const previews = screenshotItems.value.filter(
    item =>
      normalize(item.label + ' screenshots').includes(term) ||
      normalize(item.label + ' gallery').includes(term) ||
      item.tech.some(tag => normalize(tag) === technology)
  )
  return [...actions, ...previews]
})
function highlight() {
  document.getElementById('command-' + selected.value)?.scrollIntoView({ block: 'nearest' })
}
watch(query, () => {
  selected.value = 0
  notice.value = ''
  nextTick(highlight)
})
function move(delta) {
  const n = results.value.length
  if (!n) return
  selected.value = (selected.value + delta + n) % n
  nextTick(highlight)
}
/** @param {Command | undefined} item */
async function execute(item) {
  if (!item) return
  if (item.copy) {
    try {
      await navigator.clipboard.writeText(item.copy)
      notice.value = 'Copied ' + item.copy
    } catch {
      notice.value = 'Copy manually — ' + item.copy
    }
    return
  }
  modal.value?.close()
  if (item.to) await router.push(item.to)
  else if (item.href) window.open(item.href, '_blank', 'noopener,noreferrer')
  else {
    const link = document.createElement('a')
    link.href = '/lakshman-patel-resume.pdf'
    link.download = 'lakshman-patel-resume.pdf'
    link.click()
  }
}
function onClose() {
  // A queued close event can arrive after the palette has reopened.
  if (!modal.value?.open) visible.value = false
}
async function open() {
  if (document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]')) return
  if (!gallery.value.length) {
    import('@/data/gallery.js').then(({ galleryProjects }) => {
      gallery.value = galleryProjects
    })
  }
  emit('opening')
  visible.value = true
  query.value = ''
  selected.value = 0
  notice.value = ''
  await nextTick()
  modal.value?.showModal()
  field.value?.focus()
  highlight()
}
function shortcut(event) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    if (modal.value?.open) modal.value.close()
    else open()
  }
}
defineExpose({ open })
onMounted(() => window.addEventListener('keydown', shortcut))
onUnmounted(() => window.removeEventListener('keydown', shortcut))
</script>
<style scoped>
header,
li {
  display: flex;
  gap: 12px;
  align-items: center;
}
header {
  border-bottom: var(--card-border);
  padding: 10px 14px 10px 20px;
}
input {
  background: transparent;
  border: none;
  color: inherit;
  font: inherit;
  min-width: 0;
  flex: 1;
  padding: 10px 0;
}
ul {
  overflow-y: auto;
  max-height: 50dvh;
  padding: 8px;
}
li {
  cursor: pointer;
  justify-content: space-between;
  padding: 13px 15px;
  border-radius: 12px;
  font-weight: 600;
}
li img {
  width: 60px;
  aspect-ratio: 16 / 10;
  border-radius: 6px;
  object-fit: cover;
  border: var(--card-border);
}
.result-name {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.result-name small {
  display: block;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.result-type {
  display: flex;
  align-items: center;
  gap: 4px;
}
@media (max-width: 440px) {
  li {
    padding: 10px 8px;
    gap: 8px;
  }
  li img {
    width: 42px;
  }
  .result-type {
    font-size: 0.74rem;
  }
  input {
    font-size: 1rem;
  }
}
li:hover {
  background: var(--bg-secondary);
}
li[aria-selected='true'] {
  color: var(--accent-hover);
  background: var(--accent-glow);
}
small,
p {
  color: var(--text-secondary);
  font-size: 0.83rem;
  font-weight: 500;
}
p {
  padding: 14px 20px;
  border-top: var(--card-border);
  overflow-wrap: anywhere;
}
</style>
