import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function AboutPreview() {
  return (
    <section className="px-6 py-20 md:px-10 md:py-28 lg:px-16">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 md:grid-cols-[0.35fr_0.65fr] md:gap-16">

          {/* Section Label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm tracking-[0.18em] text-muted uppercase">
              01 / About me
            </p>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="max-w-3xl font-display text-4xl leading-tight text-charcoal md:text-5xl">
              A curious mind, a builder at heart.
            </h2>

            <div className="mt-7 max-w-2xl space-y-5 text-base leading-7 text-muted md:text-lg">
              <p>
                I'm a final-year B.Tech student specializing in Artificial
                Intelligence & Data Science, currently growing as a Full Stack
                Developer.
              </p>

              <p>
                I enjoy turning ideas into practical digital solutions,
                exploring new technologies, and learning whatever a problem
                requires to get the job done.
              </p>

              <p>
                I'm adaptable by nature and comfortable stepping into
                unfamiliar tasks, learning along the way, and seeing things
                through to completion.
              </p>
            </div>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center border-b border-charcoal/30 pb-1 text-sm text-charcoal transition-colors duration-300 hover:border-blush hover:text-rose"
            >
              More about me <span className="ml-2">↗</span>
            </Link>
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default AboutPreview;