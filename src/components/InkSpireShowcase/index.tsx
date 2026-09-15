import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function InkSpireShowcase() {
  return (
    <section className="px-6 pb-20 md:px-10 md:pb-28 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Project Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-8 border-t border-line pt-10 md:grid-cols-[0.12fr_0.58fr_0.3fr] md:gap-12"
        >
          <span className="text-sm text-muted">
            04
          </span>

          <div>
            <p className="text-xs tracking-[0.16em] text-muted uppercase">
              Virtual Internship Project
            </p>

            <h2 className="mt-3 font-display text-4xl leading-tight text-charcoal md:text-5xl">
              Ink-Spire
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-muted md:text-lg">
              An interactive AI-powered storytelling application created to
              help users develop ideas, shape narratives, and explore creative
              writing with AI.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["AI", "Web Application", "Creative Tech"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-charcoal/10 px-3 py-1 text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-start gap-5 md:justify-end">
            <span className="text-sm text-muted">
              Infosys Virtual Internship
            </span>

            <Link
              to="/projects/ink-spire"
              className="inline-flex items-center border-b border-charcoal/30 pb-1 text-sm text-charcoal transition-colors duration-300 hover:border-blush hover:text-rose"
            >
              Case study <span className="ml-2">↗</span>
            </Link>
          </div>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-10 overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream"
        >
          <div className="flex min-h-[360px] items-center justify-center p-5 md:min-h-[520px] md:p-12">
            <div className="w-full max-w-5xl rounded-[1.5rem] border border-charcoal/10 bg-ivory p-5 md:p-8">
              <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-xs tracking-[0.18em] text-muted uppercase">
                    AI Story Co-Writer
                  </p>

                  <h3 className="mt-2 font-display text-3xl text-charcoal md:text-4xl">
                    Ink-Spire
                  </h3>
                </div>

                <span className="inline-flex items-center gap-2 text-xs text-muted">
                  <span className="h-2 w-2 rounded-full bg-rose" />
                  AI generated
                </span>
              </div>

              <div className="grid gap-8 pt-6 md:grid-cols-[0.7fr_0.3fr]">
                <div>
                  <p className="text-xs tracking-[0.14em] text-muted uppercase">
                    Current story
                  </p>

                  <h4 className="mt-3 font-display text-3xl leading-tight text-charcoal md:text-4xl">
                    The City Beyond the Rain
                  </h4>

                  <div className="mt-6 space-y-3 text-sm leading-7 text-muted md:text-base">
                    <p>
                      By midnight, the rain had covered every street in silver.
                    </p>

                    <p>
                      Mira followed the quietest sound through the old market,
                      where the city seemed to be holding its breath.
                    </p>

                    <p className="text-charcoal">
                      At the end of the lane, a door appeared where no wall had
                      stood before.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-6 border-t border-line pt-5 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                  <div>
                    <p className="text-xs tracking-[0.14em] text-muted uppercase">
                      Writing prompt
                    </p>

                    <div className="mt-3 rounded-xl border border-charcoal/10 bg-cream p-4 text-sm leading-6 text-muted">
                      What waits beyond the door?
                    </div>
                  </div>

                  <button
                    type="button"
                    className="self-start inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
                  >
                    Continue story <span>→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default InkSpireShowcase;