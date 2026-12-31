import { useEffect, useId, useRef, useState } from 'react'
import FadeCard from './FadeCard.jsx'
import { useLang } from '../lang.js'

const shots = Object.fromEntries(
  Object.entries(import.meta.glob('../assets/sites/*.webp', { eager: true, import: 'default' })).map(([path, url]) => [
    path.split('/').pop().replace('.webp', ''),
    url,
  ]),
)

const domain = (url) => url && new URL(url).hostname.replace(/^www\./, '')

// Screenshot inside a small browser frame; client sites without one get a placeholder with the domain.
// App screenshots (no url) show their window label in the bar instead.
function BrowserShot({ project, large = false }) {
  const { t, p } = useLang()
  const src = shots[project.shot]
  const label = p(project.window) ?? domain(project.url)
  return (
    <span className={`browser ${large ? 'browser--large' : ''}`}>
      <span className="browser__bar" aria-hidden="true">
        <i /><i /><i />
        <span className="browser__url mono">{label}</span>
      </span>
      {src ? (
        <img className="browser__img" src={src} alt={p(project.alt) ?? t.work.shotAlt(label)} loading="lazy" />
      ) : (
        <span className="browser__empty mono" aria-hidden="true">{label}</span>
      )}
    </span>
  )
}

// Artwork such as a module logo, shown without the browser frame.
function Cover({ project }) {
  const { t, p } = useLang()
  return <img className="cover" src={shots[project.cover]} alt={p(project.alt) ?? t.work.coverAlt(project.title)} loading="lazy" />
}

function tilt(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`)
  el.style.setProperty('--ry', `${(x - 0.5) * 10}deg`)
  el.style.setProperty('--mx', `${x * 100}%`)
  el.style.setProperty('--my', `${y * 100}%`)
}

function untilt(e) {
  e.currentTarget.style.setProperty('--rx', '0deg')
  e.currentTarget.style.setProperty('--ry', '0deg')
}

function ProjectModal({ project, onClose }) {
  const { t, p, tag, path } = useLang()
  const panelRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key !== 'Tab') return
      // Keep Tab and Shift+Tab cycling inside the popup instead of reaching the page behind it.
      const items = panelRef.current.querySelectorAll('a[href], button:not(:disabled)')
      const first = items[0]
      const last = items[items.length - 1]
      const inside = panelRef.current.contains(document.activeElement)
      if (e.shiftKey && (document.activeElement === first || !inside)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={onClose}>
      <div className="modal__panel card" ref={panelRef} onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label={t.work.close} autoFocus>
          ×
        </button>
        <p className="mono muted">
          {t.work.category[project.category]} · {project.year} · {p(project.role)}
        </p>
        {project.cover && (
          <figure className="modal__shot">
            <Cover project={project} />
          </figure>
        )}
        {(project.category === 'client' || project.shot) && (
          <figure className="modal__shot">
            <BrowserShot project={project} large />
            {project.shot && project.url && <figcaption className="muted">{t.work.shotCaption}</figcaption>}
          </figure>
        )}
        <h3 id="modal-title">{p(project.title)}</h3>
        <p className="modal__metric gradient-text">{p(project.metric)}</p>
        <p>{p(project.description)}</p>
        <div className="tags">
          {project.tags.map((tg) => (
            <span className="tag" key={tg}>{tag(tg)}</span>
          ))}
        </div>
        <div className="modal__links">
          {project.post && (
            <a className="btn btn--primary" href={path(`/blog/${project.post}/`)}>
              {t.work.readPost} <span aria-hidden="true">→</span>
            </a>
          )}
          {project.url && (
            <a className="btn btn--primary" href={project.url} target="_blank" rel="noreferrer">
              {project.category === 'contrib' ? t.work.viewDrupal : t.work.visit} <span aria-hidden="true">↗</span>
              <span className="sr-only">{t.newTab}</span>
            </a>
          )}
          {project.atoms && (
            <a className="btn btn--primary" href={project.atoms} target="_blank" rel="noreferrer">
              {t.work.viewAtoms} <span aria-hidden="true">↗</span>
              <span className="sr-only">{t.newTab}</span>
            </a>
          )}
          {project.repo && (
            <a className="btn btn--ghost" href={project.repo} target="_blank" rel="noreferrer">
              {t.work.source} <span aria-hidden="true">↗</span>
              <span className="sr-only">{t.newTab}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

// Project cards and the popup they open: used by the Work section, the home page's modules section and /contributions/.
// `activeTag` highlights the skill being filtered on.
export default function ProjectGrid({ items, activeTag }) {
  const { t, p, tag, path } = useLang()
  const [selected, setSelected] = useState(null)
  // Several grids can be on the page, so each prefixes its cards' ids with its own.
  const id = useId()
  // The card that opened the popup gets focus back when it closes.
  const openerRef = useRef(null)

  function open(e, project) {
    openerRef.current = e.currentTarget
    setSelected(project)
  }

  function close() {
    setSelected(null)
    openerRef.current?.focus()
  }

  const card = (pr, i) => {
    return (
      <FadeCard className="project-cell" key={pr.url || pr.repo} index={i} onMouseMove={tilt} onMouseLeave={untilt}>
        <button
          className={`project card project--${pr.category} ${pr.post ? 'project--has-post' : ''}`}
          onClick={(e) => open(e, pr)}
          // Named by the title alone (not the screenshot, metric and tags too), with the summary as its description.
          aria-labelledby={`${id}-${i}-title`}
          aria-describedby={`${id}-${i}-desc`}
        >
          <span className="project__glow" aria-hidden="true" />
          {pr.cover && <Cover project={pr} />}
          {(pr.category === 'client' || pr.shot) && <BrowserShot project={pr} />}
          <span className="project__top">
            <span className="project__cat mono">{t.work.category[pr.category]}</span>
            <span className="project__year mono">{pr.year}</span>
          </span>
          <span className="project__title" id={`${id}-${i}-title`}>{p(pr.title)}</span>
          <span className="project__metric">{p(pr.metric)}</span>
          <span className="project__desc" id={`${id}-${i}-desc`}>{p(pr.description)}</span>
          <span className="tags">
            {pr.tags.slice(0, 4).map((tg) => (
              <span className={`tag ${tg === activeTag ? 'is-match' : ''}`} key={tg}>{tag(tg)}</span>
            ))}
          </span>
        </button>
        {pr.post && (
          <a className="project__post mono" href={path(`/blog/${pr.post}/`)}>
            {t.work.readPost} <span aria-hidden="true">→</span>
          </a>
        )}
      </FadeCard>
    )
  }

  return (
    <>
      <div className="grid">{items.map(card)}</div>
      {selected && <ProjectModal project={selected} onClose={close} />}
    </>
  )
}
