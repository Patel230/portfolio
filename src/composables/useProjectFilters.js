import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { filterProjects, technologyLabel } from '@/utils/projectSearch.js'

/**
 * @template {{name: string, description: string, tech: string[]}} Project
 * @param {Project[]} projects
 */
export function useProjectFilters(projects) {
  const router = useRouter()
  const route = useRoute()
  const technologies = [...new Set(projects.flatMap(p => p.tech.map(technologyLabel)))].sort(
    (a, b) => a.localeCompare(b)
  )

  // Replace the current entry so Back doesn't replay each keystroke.
  function filter(key, fallback = '', options = /** @type {string[]} */ ([])) {
    return computed({
      get() {
        const value = route.query[key]
        return typeof value === 'string' && (!options.length || options.includes(value))
          ? value
          : fallback
      },
      set(value) {
        router.replace({ query: { ...route.query, [key]: value === fallback ? undefined : value } })
      }
    })
  }

  const query = filter('q')
  const technology = filter('tech', '', technologies)
  const status = filter('status', 'all', ['live', 'dev'])
  const matches = computed(() => filterProjects(projects, query.value, technology.value))

  function reset() {
    router.replace({ query: { ...route.query, q: undefined, tech: undefined, status: undefined } })
  }

  return { query, technology, technologies, status, matches, reset }
}
