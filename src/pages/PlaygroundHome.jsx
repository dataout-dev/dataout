import { Link } from 'react-router-dom'
import { playgrounds } from '../data/playgrounds'
import { pathColors } from '../data/pathColors'
import Reveal from '../components/Reveal'
import { Code, Database, Sparkle } from '@phosphor-icons/react'

const playgroundIcons = {
  sql: Database,
  python: Code,
}

function PlaygroundHome() {
  return (
    <div className="redesigned-page bg-cream">
      <section className="relative overflow-hidden bg-hero-pattern hero-symbol hero-symbol-playground">
        <div className="relative mx-auto max-w-5xl px-8 pb-16 pt-28 sm:pt-32">
          <span className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 landing-button-xsm text-white">
            <Sparkle className="h-3.5 w-3.5" weight="fill" />
            Playgrounds
          </span>
          <h1 className="mb-6 landing-heading-1 leading-[1.05] text-white max-w-[680px]">
            Practice with
            <br />
            real data.
          </h1>
          <p className="max-w-lg leading-relaxed landing-body-2 text-white/75">
            Open a notebook, load a dataset or bring your own file, and try things out. Nothing to install, and
            everything runs in your browser.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-8 py-16">
        <div className="mb-8">
          <p className="mb-3 landing-caption-3 uppercase tracking-widest text-page-accent">Playgrounds</p>
          <h2 className="landing-heading-5 text-heading">Pick a place to experiment.</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {playgrounds.map((playground, i) => {
            const Icon = playgroundIcons[playground.id]
            const colors = pathColors[playground.id]
            const inner = (
              <>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `color-mix(in srgb, ${colors.hero} 14%, white)`, color: colors.accent }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="landing-caption-5 tracking-wide text-caption">
                    {playground.available ? 'AVAILABLE' : 'SOON'}
                  </span>
                </div>
                <p className="landing-title-2 text-heading mb-2">{playground.name}</p>
                <p className="landing-body-6 text-body-text leading-relaxed mb-5">{playground.description}</p>
                <p className="mt-auto landing-caption-5 text-caption">
                  {playground.available ? 'Open notebook' : 'In the works'}
                </p>
              </>
            )

            return playground.available ? (
              <Reveal
                key={playground.id}
                as={Link}
                index={i}
                to={playground.path}
                className="group flex flex-col h-full rounded-2xl border border-heading/10 bg-surface p-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-heading/20 hover:scale-[1.01] active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-heading"
              >
                {inner}
              </Reveal>
            ) : (
              <Reveal
                key={playground.id}
                as="div"
                index={i}
                className="flex flex-col h-full rounded-2xl border border-heading/10 bg-surface p-6 opacity-50 cursor-not-allowed"
              >
                {inner}
              </Reveal>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default PlaygroundHome
