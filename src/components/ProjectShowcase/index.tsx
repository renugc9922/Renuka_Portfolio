import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import rewHomeImage from "../../assets/rew-home.png";

function ProjectShowcase() {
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
            01
          </span>

          <div>
            <p className="text-xs tracking-[0.16em] text-muted uppercase">
              Client Website
            </p>

            <h2 className="mt-3 font-display text-4xl leading-tight text-charcoal md:text-5xl">
              REW Website
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-muted md:text-lg">
              A modern, responsive corporate website developed for Shri Renuka
              Engineering Works, showcasing its engineering services,
              manufacturing capabilities, infrastructure, achievements,
              careers, and contact information.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["HTML", "CSS", "JavaScript"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-charcoal/10 px-3 py-1 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="flex items-start md:justify-end">
            <Link
              to="/projects/rew-website"
              className="inline-flex items-center border-b border-charcoal/30 pb-1 text-sm text-charcoal transition-colors duration-300 hover:border-blush hover:text-rose"
            >
              View case study <span className="ml-2">↗</span>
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
            src={rewHomeImage}
            alt="REW Website homepage"
            className="h-auto w-full object-cover"
          />
        </motion.div>

      </div>
    </section>
  );
}

export default ProjectShowcase;