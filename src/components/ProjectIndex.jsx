import { useEffect } from 'react'
import { profile, projects } from '../data.js'
import ProjectGrid from './ProjectGrid.jsx'
import { useLang } from '../lang.js'
import { setDescription } from '../meta.js'

// Every project of one category on its own page: /contributions/ (Drupal.org modules) and /client-sites/, also under /es/.
// `text` is the page's key in strings.js.
export default function ProjectIndex({ category, text }) {
  const { t, path } = useLang()
  const { title, sub, description } = t[text]

  useEffect(() => {
    document.title = `${title} · ${profile.name}`
    setDescription(description)
    return () => {
      document.title = t.meta.title
      setDescription(t.meta.description)
    }
  }, [title, description, t])

  return (
    <main className="post blog-index section" id="main">
      <div className="container">
        <a className="post__back mono" href={path('/')}>← {t.blog.home}</a>
        <h1 className="post__title">{title}</h1>
        <p className="section__sub">{sub}</p>
        <ProjectGrid items={projects.filter((pr) => pr.category === category)} />
      </div>
    </main>
  )
}
