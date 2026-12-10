/**
 * @template {{name: string, description: string, tech: string[]}} Project
 * @param {Project[]} projects
 * @param {string} query
 */
export function filterProjects(projects, query) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  if (!terms.length) return projects

  return projects.filter(project => {
    const text = [project.name, project.description, ...project.tech].join(' ').toLowerCase()
    return terms.every(term => text.includes(term))
  })
}
