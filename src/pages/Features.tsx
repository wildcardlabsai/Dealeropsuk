import PageHero from '../components/ui/PageHero'
import CtaBanner from '../components/ui/CtaBanner'
import { AppScreen, ScreenFrame } from '../components/mockups/Screens'
import { Link } from '../router/router'
import { features } from '../content/features'
import { featureIcons } from '../components/featureIcon'
import { ArrowRight, Check, Info } from '../components/Icons'
import { productStatusNote } from '../config/site'
import './pages.css'

export default function Features() {
  return (
    <>
      <PageHero
        layout="text"
        crumbs={[{ label: 'Features' }]}
        eyebrow="DealerSuite features"
        title={
          <>
            The tools to run <em>your dealership.</em>
          </>
        }
        lead="Seven connected modules covering the working life of every vehicle — from the day it arrives to the day it is sold and beyond. Use them together as one platform, configured around the way your dealership works."
        actions={
          <div className="pnav pnav--dark">
            {features.map((f) => {
              const Icon = featureIcons[f.icon]
              return (
                <Link key={f.slug} to={`#${f.slug}`}>
                  <Icon /> {f.name}
                </Link>
              )
            })}
          </div>
        }
      />

      <section className="section" aria-label="DealerSuite modules">
        <div className="wrap">
          <p className="status-note status-note--top">
            <Info aria-hidden="true" /> {productStatusNote}
          </p>
          {features.map((f, i) => {
            const Icon = featureIcons[f.icon]
                    return (
              <article key={f.slug} id={f.slug} className={`frow${i % 2 ? ' frow--flip' : ''}`}>
                <div>
                  <p className="frow__num">
                    <Icon /> {String(i + 1).padStart(2, '0')} — {f.name.toUpperCase()}
                    {f.availability && <span className="pill pill--in-development">{f.availability}</span>}
                  </p>
                  <h2>{f.title}</h2>
                  <p>{f.lead}</p>
                  <ul className="ticks">
                    {f.capabilities.slice(0, 4).map((c) => (
                      <li key={c.title}>
                        <Check /> {c.title}
                      </li>
                    ))}
                  </ul>
                  <Link to={`/features/${f.slug}`} className="btn btn--primary">
                    Explore {f.name} <ArrowRight />
                  </Link>
                </div>
                <ScreenFrame>
                  <AppScreen screen={f.screen} />
                </ScreenFrame>
              </article>
            )
          })}
        </div>
      </section>

      <CtaBanner title="Want to see the modules in action?" text="We’ll walk you through the parts of DealerSuite that matter most to your dealership." />
    </>
  )
}
