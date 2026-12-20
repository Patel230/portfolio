import { studies } from '../data/lab.js'

// A tiny in-browser TF-IDF index. Use the same tokenizer for documents and prompts.
const stop = new Set(
  'a an to the is for how where from with of then can my in and or that when it do what me i after want which you this'.split(
    ' '
  )
)
function tokens(text) {
  return (text.toLowerCase().match(/[a-z0-9]+/g) || []).filter(word => !stop.has(word))
}
const documents = studies.map(study =>
  tokens(
    [
      study.title,
      study.keywords,
      study.example,
      study.question,
      study.decision,
      ...study.nodes.flat()
    ].join(' ')
  )
)
const idf = new Map(
  [...new Set(documents.flat())].map(word => [
    word,
    1 + Math.log((documents.length + 1) / (1 + documents.filter(doc => doc.includes(word)).length))
  ])
)
function vector(words) {
  const counts = new Map()
  for (const word of words) if (idf.has(word)) counts.set(word, (counts.get(word) || 0) + 1)
  const weighted = Array.from(counts, ([word, count]) => [
    word,
    (1 + Math.log(count)) * (idf.get(word) ?? 0)
  ])
  const length = Math.hypot(...weighted.map(([, value]) => value))
  return new Map(weighted.map(([word, value]) => [word, value / length]))
}
const index = documents.map(vector)
export function matchProject(prompt) {
  const query = vector(tokens(prompt))
  return (
    index
      .map((doc, i) => {
        const terms = [...query.keys()].filter(word => doc.has(word))
        const score = terms.reduce(
          (sum, word) => sum + (doc.get(word) ?? 0) * (query.get(word) ?? 0),
          0
        )
        return { study: studies[i], terms, score }
      })
      .filter(result => result.score > 0)
      .sort((a, b) => b.score - a.score)[0] ?? null
  )
}
