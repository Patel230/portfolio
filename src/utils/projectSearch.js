// Normalize equivalent tag spellings used by different project collections.
export function technologyLabel(tag) {
  if (/^golang$/i.test(tag)) return 'Go'
  if (/^vue(3|js)?$/i.test(tag)) return 'Vue.js'
  return tag
}

/**
 * @template {{name: string, description: string, tech: string[]}} Project
 * @param {Project[]} projects
 * @param {string} query
 */
export function filterProjects(projects, query, technology = '') {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (!terms.length && !technology) return projects

  return projects.filter(project => {
    if (technology && !project.tech.some(tag => technologyLabel(tag) === technology)) return false
    const text = [project.name, project.description, ...project.tech].join(' ').toLowerCase()
    return terms.every(term => text.includes(term))
  })
}
