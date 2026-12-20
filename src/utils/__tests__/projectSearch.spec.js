import { describe, expect, it } from 'vitest'
import { filterProjects } from '../projectSearch.js'

const projects = [
  { name: 'Agent', description: 'Local history', tech: ['Golang', 'Vue3'] },
  { name: 'Cloud', description: 'Agent automation', tech: ['MongoDB', 'Vue.js'] }
]

describe('project discovery', () => {
  it('matches words across fields without relying on order or case', () => {
    expect(filterProjects(projects, ' LOCAL   agent ')).toEqual([projects[0]])
  })
  it('matches technology tags exactly, including common aliases', () => {
    expect(filterProjects(projects, '', 'Go')).toEqual([projects[0]])
    expect(filterProjects(projects, '', 'Vue.js')).toEqual(projects)
  })
  it('requires both the keyword and the technology to match', () => {
    expect(filterProjects(projects, 'automation', 'Go')).toEqual([])
  })
})
