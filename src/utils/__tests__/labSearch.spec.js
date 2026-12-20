import { describe, expect, it } from 'vitest'
import { matchProject } from '../labSearch.js'

describe('local project matching', () => {
  it.each([
    ['Investigate missing tractor telemetry', 'monarch'],
    ['Fleet monitoring and MQTT alerts', 'monarch'],
    ['Which agent changed a line of code?', 'trace'],
    ['coordinate team dependencies', 'graphdone'],
    ['CLI plugins and model providers', 'reflect']
  ])('matches %s with evidence', (prompt, id) => {
    const result = matchProject(prompt)
    expect(result?.study.id).toBe(id)
    expect(result?.terms.length).toBeGreaterThan(0)
  })
  it('does not invent results without overlapping terms', () => {
    for (const prompt of ['', 'and to the', 'unmatchedtext', '?!'])
      expect(matchProject(prompt)).toBeNull()
  })
})
