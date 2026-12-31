import { projects } from '../data.js'
import ProjectGrid from './ProjectGrid.jsx'
import Reveal from './Reveal.jsx'
import { useLang } from '../lang.js'

// In data.js order: the most used modules first.
const modules = projects.filter((pr) => pr.category === 'contrib')

// The home page's Drupal.org section: the first six modules, with a link to the page listing all of them.
export default function Contributions() {
  const { t, path } = useLang()

  return (
    <section className="section" id="contributions">
      <div className="container">
        <Reveal className="section__head">
          <h2>{t.contributions.title}</h2>
          <p className="section__sub">{t.contributions.sub}</p>
        </Reveal>
        <ProjectGrid items={modules.slice(0, 6)} />
        <a className="blog__all mono" href={path('/contributions/')}>{t.contributions.all} →</a>
      </div>
    </section>
  )
}
