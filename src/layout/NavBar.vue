<template>
  <nav
    class="navbar"
    :class="{ scrolled: isScrolled }"
    role="navigation"
    aria-label="Main navigation"
  >
    <div class="scroll-progress" aria-hidden="true" :style="{ width: scrollProgress + '%' }" />
    <div class="container navbar-content">
      <router-link to="/" class="logo" aria-label="Go to homepage">
        <img src="/lakshman.jpg" alt="" width="40" height="40" class="logo-avatar" />
        <span class="logo-name">Lakshman Patel</span>
      </router-link>

      <!-- Theme toggle (mobile bar; desktop uses the one in the link row) -->
      <button
        type="button"
        class="theme-toggle theme-toggle--bar"
        :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
        :title="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
        @click="toggleTheme"
      >
        <Sun v-if="theme === 'dark'" :size="18" aria-hidden="true" />
        <Moon v-else :size="18" aria-hidden="true" />
      </button>

      <!-- Mobile Menu Button -->
      <button
        ref="menuButtonRef"
        class="mobile-menu-btn"
        :aria-expanded="isMenuOpen"
        aria-controls="nav-menu"
        :aria-label="isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'"
        @click="toggleMenu"
      >
        <span class="menu-icon" :class="{ 'is-open': isMenuOpen }">
          <span />
          <span />
          <span />
        </span>
      </button>

      <!-- Navigation Links (desktop bar + mobile full-screen) -->
      <div
        id="nav-menu"
        ref="menuRef"
        tabindex="-1"
        class="nav-links"
        :class="{ 'is-open': isMenuOpen }"
      >
        <router-link
          to="/"
          class="nav-link"
          active-class=""
          exact-active-class=""
          :class="{ active: $route.path === '/' && activeSection === '' }"
          :aria-current="$route.path === '/' && activeSection === '' ? 'page' : undefined"
          @click="closeMenu"
        >
          Home
        </router-link>

        <div
          v-for="group in navGroups"
          :key="group.label"
          class="nav-group"
          @mouseenter="openGroup(group.label)"
          @mouseleave="leaveGroup(group.label, $event)"
          @focusout="handleGroupFocusOut(group.label, $event)"
        >
          <button
            class="nav-link nav-group-trigger"
            :class="{ active: groupActive(group.label), 'is-open': openGroups[group.label] }"
            :aria-expanded="Boolean(openGroups[group.label])"
            @click="toggleGroup(group.label, $event)"
          >
            {{ group.label }}
            <ChevronDown class="group-chevron" aria-hidden="true" />
          </button>
          <div class="dropdown" :class="{ open: openGroups[group.label] }">
            <component
              :is="item.type === 'route' ? RouterLink : 'a'"
              v-for="item in group.items"
              :key="item.label"
              v-bind="item.type === 'route' ? { to: item.to } : { href: sectionHref(item.id) }"
              class="dropdown-link"
              :class="{ active: itemActive(item) }"
              :aria-current="
                itemActive(item) ? ($route.path === item.to ? 'page' : 'true') : undefined
              "
              @click="handleItemClick(item, $event)"
            >
              {{ item.label }}
            </component>
          </div>
        </div>

        <button
          class="nav-link palette-trigger"
          type="button"
          aria-label="Open command palette"
          aria-keyshortcuts="Meta+k Control+k"
          @click="palette?.open()"
        >
          <Search :size="17" aria-hidden="true" /><span>Search</span><kbd>{{ shortcut }}</kbd>
        </button>
        <a
          class="nav-link resume-link"
          href="/lakshman-patel-resume.pdf"
          download
          title="Download résumé (PDF)"
          @click="resetMenu"
        >
          <Download :size="17" aria-hidden="true" />Résumé
        </a>
        <a
          :href="contactLink"
          class="nav-link contact-nav-link"
          :class="{ active: activeSection === 'contact' }"
          :aria-current="activeSection === 'contact' ? 'true' : undefined"
          @click.prevent="handleNavClick('contact')"
          ><svg
            class="contact-scribble"
            viewBox="0 0 120 36"
            preserveAspectRatio="none"
            aria-hidden="true"
            focusable="false"
          >
            <ellipse
              cx="60"
              cy="18"
              rx="56"
              ry="14.5"
              fill="none"
              stroke="#ffbedc"
              stroke-width="2.5"
              transform="rotate(-2 60 18)"
            />
            <ellipse
              cx="60"
              cy="18"
              rx="53"
              ry="12"
              fill="none"
              stroke="#045df3"
              stroke-opacity="0.35"
              stroke-width="1.5"
              transform="rotate(1.5 60 18)"
            />
          </svg>
          Contact</a
        >
        <button
          type="button"
          class="theme-toggle"
          :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          :title="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'"
          @click="toggleTheme"
        >
          <Sun v-if="theme === 'dark'" :size="18" aria-hidden="true" />
          <Moon v-else :size="18" aria-hidden="true" />
        </button>
      </div>
    </div>
  </nav>
  <CommandPalette ref="palette" @opening="resetMenu" />
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { ChevronDown, Download, Moon, Sun, Search } from 'lucide-vue-next'
import CommandPalette from '@/components/CommandPalette.vue'
const palette = ref(/** @type {InstanceType<typeof CommandPalette>|null} */ (null))
import { useFocusTrap } from '@/composables/useFocusTrap.js'
import { scrollBehavior } from '@/utils/motion.js'

const route = useRoute()
const router = useRouter()
const shortcut = /Mac/.test(navigator.userAgent) ? '⌘ K' : 'Ctrl K'
const isMenuOpen = ref(false)
const menuRef = ref(/** @type {HTMLElement | null} */ (null))
const menuButtonRef = ref(/** @type {HTMLElement | null} */ (null))
const isScrolled = ref(false)
const scrollProgress = ref(0)
const openGroups = reactive({})

// Theme: initial value set pre-paint by /theme-init.js; keep in sync
// across tabs via the storage event.
const theme = ref(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
function applyTheme(next) {
  const root = document.documentElement
  theme.value = next
  root.dataset.theme = next
  // Tint the browser bar to match the site, whose theme can differ from the device's.
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute('content', getComputedStyle(root).getPropertyValue('--bg-primary').trim())
}
function toggleTheme() {
  const next = theme.value === 'dark' ? 'light' : 'dark'
  applyTheme(next)
  try {
    localStorage.setItem('lp-theme', next)
  } catch {
    /* storage unavailable — theme still applies for this tab */
  }
}
function syncTheme(event) {
  if (event.key === 'lp-theme' && (event.newValue === 'dark' || event.newValue === 'light')) {
    applyTheme(event.newValue)
  }
}

const { activate: trapMenuFocus, deactivate: releaseMenuFocus } = useFocusTrap()

const isHomePage = computed(() => route.path === '/')

const navGroups = [
  {
    label: 'About',
    items: [
      { type: 'section', id: 'about', label: 'About' },
      { type: 'section', id: 'experience', label: 'Experience' },
      { type: 'section', id: 'skills', label: 'Skills' },
      { type: 'section', id: 'portfolio-stack', label: 'Stack' },
      { type: 'route', to: '/blog', label: 'Journey' }
    ]
  },
  {
    label: 'Projects',
    items: [
      { type: 'section', id: 'projects', label: 'Projects' },
      { type: 'route', to: '/creations', label: 'Creations' },
      { type: 'route', to: '/lab', label: 'Engineering lab' },
      { type: 'route', to: '/gallery', id: 'gallery', label: 'Gallery' }
    ]
  },
  {
    label: 'Community',
    items: [
      { type: 'section', id: 'opensource', label: 'Open Source' },
      { type: 'section', id: 'github', label: 'GitHub' }
    ]
  }
]

const sectionHref = id => (isHomePage.value ? `#${id}` : `/#${id}`)
const contactLink = computed(() => sectionHref('contact'))

const activeSection = ref('')
// In page order
const SECTIONS = [
  'projects',
  'about',
  'experience',
  'skills',
  'gallery',
  'opensource',
  'github',
  'portfolio-stack',
  'contact'
]

const itemActive = item => route.path === item.to || activeSection.value === item.id

const groupActive = label => {
  const group = navGroups.find(g => g.label === label)
  return group ? group.items.some(itemActive) : false
}

const closeAllGroups = () => {
  for (const key of Object.keys(openGroups)) openGroups[key] = false
}

const desktopNav = window.matchMedia('(min-width: 1024px)')
const finePointer = window.matchMedia('(pointer: fine)')
const useHover = () => desktopNav.matches && finePointer.matches

// Desktop: hover opens/closes (click keeps it open); keyboard/touch
// (click detail === 0 or coarse pointer) toggles as before.
const openGroup = label => {
  if (useHover()) openGroups[label] = true
}
const leaveGroup = (label, event) => {
  const dropdown = event.currentTarget.querySelector('.dropdown')
  if (useHover() && !dropdown?.contains(document.activeElement)) openGroups[label] = false
}
const handleGroupFocusOut = (label, event) => {
  if (!isMenuOpen.value && !event.currentTarget.contains(event.relatedTarget)) {
    openGroups[label] = false
  }
}
const toggleGroup = (label, event) => {
  if (useHover() && event && event.detail > 0) {
    openGroups[label] = true
    return
  }
  openGroups[label] = !openGroups[label]
}

const handleItemClick = (item, event) => {
  if (item.type === 'section') {
    event.preventDefault()
    handleNavClick(item.id)
  } else {
    activeSection.value = ''
  }
  closeMenu()
  closeAllGroups()
}

let scrollLocked = false
let scrollLockTimer = null

let sectionObserver = null

// The section being read is the last one whose top has passed 40% of the screen. Going by
// position keeps a highlight in the gaps between sections and at the foot of the page.
const refreshActiveSection = () => {
  if (!isHomePage.value || scrollLocked) return
  const line = window.innerHeight * 0.4
  const passed = SECTIONS.filter(id => {
    const section = document.getElementById(id)
    return section && section.getBoundingClientRect().top <= line
  })
  activeSection.value = passed.at(-1) ?? ''
}

const setupSectionObserver = () => {
  sectionObserver?.disconnect()
  if (!isHomePage.value) return
  const sections = SECTIONS.map(id => document.getElementById(id)).filter(el => el !== null)
  if (!sections.length) {
    // The home page loads on its own; on a slow connection it isn't here yet.
    observerSetupTimer = setTimeout(setupSectionObserver, 200)
    return
  }
  // Fires as a section's top crosses the 40% line above
  sectionObserver = new IntersectionObserver(refreshActiveSection, {
    rootMargin: '-80px 0px -60% 0px'
  })
  for (const section of sections) sectionObserver.observe(section)
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const scrollToSection = section => {
  const el = document.getElementById(section)
  if (el) {
    el.scrollIntoView({ behavior: scrollBehavior() })
  }
}

const handleNavClick = async section => {
  closeMenu()
  closeAllGroups()
  activeSection.value = section
  scrollLocked = true
  if (isHomePage.value) {
    scrollToSection(section)
  } else {
    await router.push({ path: '/', hash: `#${section}` })
  }
  clearTimeout(scrollLockTimer)
  scrollLockTimer = setTimeout(() => {
    scrollLocked = false
    refreshActiveSection()
  }, 1500)
}

// Close menus/dropdowns when clicking outside
const handleClickOutside = event => {
  // The hamburger lives outside the menu panel — without this guard its
  // own click bubbles here and closes the menu it just opened.
  if (menuButtonRef.value?.contains(event.target)) return
  if (menuRef.value && !menuRef.value.contains(event.target)) {
    closeMenu()
    closeAllGroups()
  }
}

// Close on escape
const handleEscape = event => {
  if (event.key !== 'Escape') return
  if (isMenuOpen.value) {
    closeMenu()
    menuButtonRef.value?.focus()
  } else {
    const dropdown = event.target instanceof Element && event.target.closest('.dropdown.open')
    if (dropdown) dropdown.parentElement?.querySelector('.nav-group-trigger')?.focus()
    closeAllGroups()
  }
}

// Prevent body scroll when mobile menu is open
const preventBodyScroll = prevent => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = prevent ? 'hidden' : ''
  }
}

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
  const max = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0
}

const resetMenu = () => {
  closeMenu()
  closeAllGroups()
}

let observerSetupTimer = null

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  document.addEventListener('keydown', handleEscape)
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('storage', syncTheme)
  desktopNav.addEventListener('change', resetMenu)
  observerSetupTimer = setTimeout(setupSectionObserver, 100)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  document.removeEventListener('keydown', handleEscape)
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('storage', syncTheme)
  desktopNav.removeEventListener('change', resetMenu)
  sectionObserver?.disconnect()
  clearTimeout(observerSetupTimer)
  clearTimeout(scrollLockTimer)
  releaseMenuFocus()
  preventBodyScroll(false)
})

watch(isHomePage, val => {
  if (!val) activeSection.value = ''
  clearTimeout(observerSetupTimer)
  observerSetupTimer = setTimeout(setupSectionObserver, 100)
})

// Toggle body scroll and trap focus while the full-screen menu is open
watch(
  isMenuOpen,
  open => {
    preventBodyScroll(open)
    if (open) {
      trapMenuFocus(menuRef.value, menuButtonRef.value)
    } else {
      releaseMenuFocus()
    }
  },
  { flush: 'post' }
)
</script>

<style scoped>
.resume-link,
.palette-trigger {
  display: flex;
  align-items: center;
  gap: 7px;
}
.palette-trigger kbd {
  font: 600 0.76rem var(--font-mono);
  padding: 3px 5px;
  color: var(--text-secondary);
  background: var(--bg-tertiary);
  border-radius: 5px;
}
@media (min-width: 1024px) {
  .palette-trigger span {
    display: none;
  }
}
@media (max-width: 1120px) {
  .palette-trigger kbd {
    display: none;
  }
}
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background-color: var(--nav-bg);
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
  border-bottom: 1px solid var(--border);
  z-index: 1000;
  height: var(--header-height);
  display: flex;
  align-items: center;
  transition:
    background-color 0.3s ease,
    box-shadow 0.3s ease;
}

.navbar.scrolled {
  box-shadow: none;
  background-color: var(--nav-bg-scrolled);
}

.scroll-progress {
  position: absolute;
  top: 0;
  left: 0;
  height: 3px;
  width: 0;
  background: var(--accent);
  transition: width 0.1s linear;
  z-index: 3;
}

.navbar-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* NavBar spans wider than the 1120px content container (1440px track). */
  max-width: 1440px;
  width: 100%;
  padding: 0 40px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  transition: transform 0.2s ease;
}

.logo:hover {
  transform: scale(1.03);
}

.logo-avatar {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  object-fit: cover;
  border: 1px solid var(--border);
}

.logo-name {
  font-family: var(--font-display);
  font-size: 22px;
  line-height: 1;
  font-weight: 700;
  color: var(--text-primary);
  white-space: nowrap;
}

.logo:hover .logo-name {
  color: var(--accent);
}

.nav-links {
  display: flex;
  gap: 2px;
  align-items: center;
  padding: 0 14px;
}

.nav-link {
  font-size: 14px;
  font-weight: 600;
  line-height: 24px;
  color: var(--text-primary);
  transition:
    color 0.25s ease,
    background-color 0.25s ease;
  position: relative;
  text-transform: none;
  letter-spacing: 0.005em;
  white-space: nowrap;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  padding: 8px 12px;
  border-radius: 10px;
}

/* Animated underline */
.nav-link::after {
  content: '';
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 4px;
  height: 2px;
  border-radius: 2px;
  background: var(--accent);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s var(--ease-spring);
}

.nav-link:hover {
  color: var(--accent);
}

.nav-link:hover::after,
.nav-link.active::after {
  transform: scaleX(1);
}

.nav-link.active {
  color: var(--accent);
}

/* Push Contact to the right as an action group */
.contact-nav-link {
  margin-left: auto;
  position: relative;
  color: var(--accent-hover);
  font-weight: 700;
  padding: 8px 18px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--accent) 9%, transparent);
}

.contact-scribble {
  display: none;
}

.theme-toggle {
  margin-left: 14px;
  width: 40px;
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-card);
  color: var(--ink);
  border: 1px solid var(--border);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  flex: 0 0 auto;
  transition:
    transform 0.15s ease-out,
    box-shadow 0.15s ease-out,
    color 0.15s ease-out;
}

.theme-toggle:hover {
  color: var(--accent);
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.theme-toggle:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.theme-toggle--bar {
  display: none;
}

/* ── Dropdown groups ── */
.nav-group {
  position: relative;
}

.nav-group-trigger {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.group-chevron {
  width: 14px;
  height: 14px;
  transition: transform 0.2s ease;
}

.nav-group-trigger.is-open .group-chevron {
  transform: rotate(180deg);
}

.dropdown {
  position: absolute;
  top: calc(100% + 12px);
  left: 50%;
  transform: translateX(-50%) translateY(-8px) scale(0.96);
  transform-origin: top center;
  min-width: 190px;
  padding: 8px;
  background: var(--bg-card);
  border: var(--card-border);
  border-radius: var(--card-radius);
  box-shadow: var(--shadow-md);
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 0.22s ease,
    transform 0.25s var(--ease-spring),
    visibility 0.22s;
  z-index: 20;
}

/* Keep the pointer inside the menu while it crosses the gap below the trigger. */
@media (min-width: 1024px) {
  .dropdown::before {
    content: '';
    position: absolute;
    inset: -14px 0 auto;
    height: 14px;
  }
}

.dropdown.open {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(0) scale(1);
}

.dropdown.open .dropdown-link {
  animation: itemIn 0.3s var(--ease-spring) backwards;
}

.dropdown.open .dropdown-link:nth-child(1) {
  animation-delay: 0.02s;
}
.dropdown.open .dropdown-link:nth-child(2) {
  animation-delay: 0.05s;
}
.dropdown.open .dropdown-link:nth-child(3) {
  animation-delay: 0.08s;
}
.dropdown.open .dropdown-link:nth-child(4) {
  animation-delay: 0.11s;
}
.dropdown.open .dropdown-link:nth-child(5) {
  animation-delay: 0.14s;
}

@keyframes itemIn {
  from {
    opacity: 0;
    transform: translateY(-4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-link {
  display: block;
  padding: 9px 14px;
  border-radius: 10px;
  font-size: 0.85rem;
  color: var(--text-secondary);
  text-decoration: none;
  transition:
    background-color 0.15s ease,
    color 0.15s ease;
}

.dropdown-link.active {
  color: var(--accent);
}

.dropdown-link:hover,
.dropdown-link:focus-visible {
  background-color: var(--bg-card-hover);
  color: var(--text-primary);
}

/* Mobile Menu Button */
.mobile-menu-btn {
  display: none;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 12px;
  box-shadow: var(--shadow-sm);
  cursor: pointer;
  padding: 8px;
  z-index: 1001;
  min-width: 44px;
  min-height: 44px;
  align-items: center;
  justify-content: center;
}

.mobile-menu-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.menu-icon {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 24px;
}

.menu-icon span {
  display: block;
  width: 100%;
  height: 2px;
  background-color: var(--text-primary);
  transition: all 0.3s ease;
  border-radius: 2px;
}

.menu-icon.is-open span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
  background-color: var(--accent);
}

.menu-icon.is-open span:nth-child(2) {
  opacity: 0;
}

.menu-icon.is-open span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
  background-color: var(--accent);
}

@media (max-width: 1023px) {
  .navbar-content {
    padding: 0 16px;
    gap: 10px;
  }

  .mobile-menu-btn {
    display: block;
  }

  .nav-links {
    position: fixed;
    top: var(--header-height);
    left: 0;
    right: 0;
    bottom: 0;
    background-color: var(--bg-card);
    flex-direction: column;
    justify-content: flex-start;
    align-items: stretch;
    gap: 6px;
    transform: translateX(100%);
    visibility: hidden;
    transition:
      transform 0.3s ease,
      visibility 0.3s;
    z-index: 999;
    padding: 24px 24px 30px;
    overflow-y: auto;
    height: calc(100dvh - var(--header-height));
  }

  .nav-links.is-open {
    transform: translateX(0);
    visibility: visible;
  }

  .nav-link {
    display: flex;
    align-items: center;
    min-height: 48px;
    font-size: 1rem;
    font-weight: 700;
    line-height: 1.4;
    padding: 10px 16px;
    text-align: left;
    background: var(--bg-primary);
    border: var(--card-border);
    border-radius: var(--card-radius);
    box-shadow: var(--shadow-sm);
  }

  .nav-link::after {
    display: none;
  }

  .nav-link.active {
    background: color-mix(in srgb, var(--accent) 14%, var(--bg-primary));
    color: var(--accent-hover);
  }

  .contact-nav-link {
    margin-left: 0;
  }

  .theme-toggle--bar {
    display: inline-flex;
    margin-left: auto;
  }

  .nav-links .theme-toggle {
    display: none;
  }

  .contact-scribble {
    display: none;
  }

  .nav-group {
    width: 100%;
  }

  .nav-group-trigger {
    justify-content: space-between;
    width: 100%;
  }

  .dropdown {
    position: static;
    transform: none;
    min-width: 0;
    padding: 0 0 0 10px;
    background: none;
    border: none;
    border-radius: 0;
    box-shadow: none;
    border-left: 2px solid var(--border);
    margin-left: 22px;
    opacity: 1;
    visibility: hidden;
    height: 0;
    overflow: hidden;
    transition: height 0.25s ease;
  }

  .dropdown.open {
    visibility: visible;
    height: auto;
    margin-block: 6px;
    transform: none;
  }

  .dropdown-link {
    display: flex;
    align-items: center;
    min-height: 44px;
    font-size: 1rem;
    padding: 8px 10px;
  }
}

/* Mobile Small (< 480px) */
@media (max-width: 479px) {
  .logo-name {
    font-size: 18px;
  }

  .nav-links {
    padding: 20px 20px 30px;
  }
}

@media (max-width: 359px) {
  .navbar-content {
    padding-inline: 12px;
    gap: 6px;
  }
  .logo {
    gap: 8px;
  }
  .logo-name {
    font-size: 16px;
  }
}

/* Focus visible styles for accessibility */
.nav-link:focus-visible,
.dropdown-link:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .nav-links,
  .menu-icon span,
  .nav-link,
  .group-chevron,
  .dropdown,
  .dropdown-link {
    transition: none;
  }

  .dropdown.open .dropdown-link {
    animation: none;
  }
}
</style>
