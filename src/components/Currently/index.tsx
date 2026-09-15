import { motion } from "framer-motion";

function Currently() {
  return (
    <section className="px-6 py-20 md:px-10 md:py-28 lg:px-16">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 border-y border-line py-10 md:grid-cols-[0.35fr_0.65fr] md:gap-16">

          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm tracking-[0.18em] text-muted uppercase">
              02 / Currently
            </p>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="font-display text-3xl leading-tight text-charcoal md:text-4xl">
              Building, learning & figuring things out — one project at a time.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">

              <div className="border-l border-blush pl-5">
                <p className="text-xs tracking-[0.16em] text-muted uppercase">
                  Focus
                </p>
                <p className="mt-2 text-base text-charcoal">
                  Full Stack Development
                </p>
              </div>

              <div className="border-l border-blush pl-5">
                <p className="text-xs tracking-[0.16em] text-muted uppercase">
                  Exploring
                </p>
                <p className="mt-2 text-base text-charcoal">
                  Java · Web Development · AI
                </p>
              </div>

              <div className="border-l border-blush pl-5">
                <p className="text-xs tracking-[0.16em] text-muted uppercase">
                  Building
                </p>
                <p className="mt-2 text-base text-charcoal">
                  Practical full-stack projects
                </p>
              </div>

              <div className="border-l border-blush pl-5">
                <p className="text-xs tracking-[0.16em] text-muted uppercase">
                  Open to
                </p>
                <p className="mt-2 text-base text-charcoal">
                  Development & analysis opportunities
                </p>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Currently;