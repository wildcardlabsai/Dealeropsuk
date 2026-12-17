import Breadcrumbs from '../components/ui/Breadcrumbs'
import CtaBanner from '../components/ui/CtaBanner'
import { Link } from '../router/router'
import { articles } from '../content/articles'
import { ArrowRight } from '../components/Icons'
import './pages.css'
import './Resources.css'
import './Article.css'

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export default function Article({ slug }: { slug: string }) {
  const a = articles.find((x) => x.slug === slug)!
  const related = articles.filter((x) => x.slug !== slug).slice(0, 3)
  return (
    <>
      <header className="art-hero">
        <div className="wrap art-hero__inner">
          <div className="art-hero__copy">
            <Breadcrumbs items={[{ label: 'Resources', to: '/resources' }, { label: a.title }]} />
            <p className="res-meta">
              <span>{a.category}</span> {a.readTime}
            </p>
            <h1>{a.title}</h1>
            <p className="art-hero__intro">{a.intro}</p>
          </div>
          <figure>
            <img src={a.image} alt={a.imageAlt} fetchPriority="high" />
          </figure>
        </div>
      </header>

      <section className="section">
        <div className="wrap art-layout">
          <aside className="art-toc" aria-labelledby="toc-title">
            <p id="toc-title" className="eyebrow">
              In this guide
            </p>
            <ol>
              {a.blocks.map((b) => (
                <li key={b.heading}>
                  <a href={`#${slugify(b.heading)}`}>{b.heading}</a>
                </li>
              ))}
            </ol>
          </aside>
          <article className="art-body">
            {a.blocks.map((b) => (
              <section key={b.heading} id={slugify(b.heading)}>
                <h2>{b.heading}</h2>
                {b.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {b.list && (
                  <ul>
                    {b.list.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
            <p className="art-disclaimer">
              This guide offers general information for independent dealers. It is not legal, financial or regulatory advice.
            </p>
          </article>
        </div>
      </section>

      <section className="section section--pale" aria-labelledby="art-related">
        <div className="wrap">
          <div className="art-related__head">
            <h2 id="art-related">More guides</h2>
            <Link to="/resources" className="arrow-link">
              All resources <ArrowRight />
            </Link>
          </div>
          <ul className="res-grid art-related">
            {related.map((r) => (
              <li key={r.slug}>
                <Link to={`/resources/${r.slug}`} className="res-card">
                  <figure>
                    <img src={r.image} alt={r.imageAlt} loading="lazy" />
                  </figure>
                  <p className="res-meta">
                    <span>{r.category}</span> {r.readTime}
                  </p>
                  <h3>{r.title}</h3>
                  <p>{r.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBanner />
    </>
  )
}
