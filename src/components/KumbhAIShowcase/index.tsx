import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import kumbhaiImage from "../../assets/kumbhai/kumbhai-01.png";

function KumbhAIShowcase() {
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
            02
          </span>

          <div>
            <p className="text-xs tracking-[0.16em] text-muted uppercase">
              Hackathon Project
            </p>

            <h2 className="mt-3 font-display text-4xl leading-tight text-charcoal md:text-5xl">
              KumbhAI
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-muted md:text-lg">
              An AI-powered crowd management system designed to make
              large-scale religious gatherings safer, smoother, and more
              organized.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["AI", "Crowd Management", "Web Application"].map((tag) => (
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
              GDG on Campus Hack-AI-thon
            </span>

            <Link
              to="/projects/kumbhai"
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
          <img
            src={kumbhaiImage}
            alt="KumbhAI crowd management system"
            className="h-auto w-full object-cover"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default KumbhAIShowcase;