import { createContentLoader } from 'vitepress'

const PALETTE = [
  '#268bd2', '#2aa198', '#859900', '#b58900', '#cb4b16',
  '#dc322f', '#d33682', '#6c71c4', '#586e75', '#839496',
  '#e6194b', '#3cb44b', '#ffe119', '#4363d8', '#f58231',
  '#911eb4', '#42d4f4', '#f032e6', '#bfef45', '#fabed4',
]

export default createContentLoader('articles/*.md', {
  excerpt: true,
  transform(raw) {
    const catColors = {}
    const labColors = {}
    let ci = 0, li = 0

    return raw
      .filter(p => !p.url.includes('_template'))
      .sort((a, b) => {
        const ta = a.frontmatter.time ? new Date(a.frontmatter.time).getTime() : 0
        const tb = b.frontmatter.time ? new Date(b.frontmatter.time).getTime() : 0
        return tb - ta
      })
      .map(p => {
        const cato = p.frontmatter.cato || 'uncategorized'
        const labels = p.frontmatter.labels || []

        if (!catColors[cato]) catColors[cato] = PALETTE[ci++ % PALETTE.length]
        for (const l of labels) {
          if (!labColors[l]) labColors[l] = PALETTE[li++ % PALETTE.length]
        }

        const brief = p.frontmatter.brief
          || (p.excerpt || '')
            .replace(/<[^>]*>/g, '')
            .replace(/&#x[0-9A-Fa-f]+;/g, '')
            .replace(/&ZeroWidthSpace;/g, '')
            .slice(0, 150)
            .trim()
          || ''

        return {
          title: p.frontmatter.title || p.url,
          url: p.url,
          brief,
          cato,
          labelList: labels,
          time: p.frontmatter.time || '',
          catoColor: catColors[cato],
          labelColors: labColors,
        }
      })
  },
})
