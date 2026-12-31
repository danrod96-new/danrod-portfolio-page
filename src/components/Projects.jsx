import { useEffect, useMemo, useRef, useState } from 'react'
import { categories, projects } from '../data.js'
import ProjectGrid from './ProjectGrid.jsx'
import Reveal from './Reveal.jsx'
import { useLang } from '../lang.js'

// Order of the groups in the "All" view. Contrib modules have their own section (Contributions.jsx), so here they
// only appear among the results of a search or a skill filter.
const groupOrder = ['client', 'contrib', 'oss']
// How many client sites the unfiltered view shows; the rest are on /client-sites/ and behind the "Client sites" filter.
const clientLimit = 6

export default function Projects({ tag: activeTag, onClearTag }) {
  const { t, p, tag, path } = useLang()
  const [category, setCategory] = useState('all')
  const [query, setQuery] = useState('')

  // A skill picked from the Skills section searches across every category. Focus moves to the line naming the
  // filter, so keyboard and screen-reader users land on the results rather than staying back in Skills.
  const tagRef = useRef(null)
  useEffect(() => {
    if (!activeTag) return
    setCategory('all')
    tagRef.current?.focus({ preventScroll: true })
  }, [activeTag])

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects
      .filter((pr) => (category === 'all' ? pr.category !== 'contrib' || activeTag || q : pr.category === category))
      .filter((pr) => !activeTag || pr.tags.includes(activeTag))
      .filter((pr) => !q || [p(pr.title), p(pr.description), ...pr.tags, ...pr.tags.map(tag)].join(' ').toLowerCase().includes(q))
  }, [category, query, activeTag, p, tag])

  // Searches and filters always show every match.
  const limited = category === 'all' && !activeTag && !query.trim()
  const visible = (c, items) => (limited && c === 'client' ? items.slice(0, clientLimit) : items)
  const hidden = limited ? Math.max(0, list.filter((pr) => pr.category === 'client').length - clientLimit) : 0

  const counts = useMemo(() => {
    const c = { all: 0 }
    for (const pr of projects) {
      if (pr.category === 'contrib') continue
      c.all += 1
      c[pr.category] = (c[pr.category] || 0) + 1
    }
    return c
  }, [])

  return (
    <section className="section" id="work">
      <div className="container">
        <Reveal className="section__head">
          <h2>{t.work.title}</h2>
          <p className="section__sub">{t.work.sub}</p>
        </Reveal>

        <div className="toolbar">
          <div className="chips" role="group" aria-label={t.work.filterLabel}>
            {categories.map((c) => (
              <button
                key={c}
                aria-pressed={category === c}
                className={`chip ${category === c ? 'is-active' : ''}`}
                onClick={() => setCategory(c)}
              >
                {t.work.categories[c]} <span className="chip__count">{counts[c]}</span>
              </button>
            ))}
          </div>
          <label className="search">
            <span className="sr-only">{t.work.search}</span>
            <input type="search" placeholder={t.work.searchPlaceholder} value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>

        {activeTag && (
          <p className="active-tag" ref={tagRef} tabIndex={-1}>
            {t.work.tagged} <strong>{tag(activeTag)}</strong>
            <button className="link" onClick={onClearTag}>{t.work.clear}</button>
          </p>
        )}

        {/* Announces how many projects match after each filter or search. */}
        <p className="sr-only" role="status">{t.work.results(list.length - hidden)}</p>

        {list.length === 0 ? (
          <p className="empty">{t.work.empty}</p>
        ) : category === 'all' ? (
          // In the "All" view the projects are grouped by kind, each under its own heading; groups with no match are left out.
          groupOrder.map((c) => {
            const items = list.filter((pr) => pr.category === c)
            if (!items.length) return null
            return (
              <div className="work-group" key={c}>
                <h3 className="work-group__title">
                  {t.work.groups[c]} <span className="work-group__count mono">{items.length}</span>
                </h3>
                <ProjectGrid items={visible(c, items)} activeTag={activeTag} />
                {c === 'client' && hidden > 0 && (
                  <a className="blog__all mono" href={path('/client-sites/')}>{t.clientSites.all} →</a>
                )}
              </div>
            )
          })
        ) : (
          <ProjectGrid items={list} activeTag={activeTag} />
        )}
      </div>
    </section>
  )
}
