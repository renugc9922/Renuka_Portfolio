import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import rewHome from "../../../assets/rew-home.png";
import rewProjects from "../../../assets/rew-projects.png";

function REWWebsite() {
  return (
    <main>
      <section className="px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24 lg:px-16">
        <div className="mx-auto max-w-7xl">

          {/* Back */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/projects"
              className="inline-flex items-center text-sm text-muted transition-colors duration-300 hover:text-rose"
            >
              ← Back to projects
            </Link>
          </motion.div>

          {/* Project Header */}
          <div className="mt-16 grid gap-10 md:grid-cols-[0.35fr_0.65fr] md:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="text-sm tracking-[0.18em] text-muted uppercase">
                01 / Web Project
              </p>
            </motion.div>

            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="max-w-4xl font-display text-5xl leading-[1.05] tracking-tight text-charcoal md:text-7xl"
              >
                REW Website
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="mt-7 max-w-2xl text-base leading-7 text-muted md:text-lg"
              >
                A modern company website created for Shri Renuka Engineering
                Works, designed to present the company, its offerings, and
                information through a clean and professional digital presence.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="mt-8 flex flex-wrap gap-2"
              >
                {[
                  "Web Development",
                  "Responsive Design",
                  "Company Website",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-charcoal/10 px-3 py-1.5 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>

          {/* REW Homepage Screenshot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-14 overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream"
          >
            <img
              src={rewHome}
              alt="REW Website homepage"
              className="h-auto w-full object-cover"
            />
          </motion.div>

          {/* Overview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-20 grid gap-10 border-t border-line pt-10 md:grid-cols-[0.35fr_0.65fr] md:gap-16"
          >
            <div>
              <p className="text-sm tracking-[0.18em] text-muted uppercase">
                02 / Overview
              </p>
            </div>

            <div className="max-w-3xl">
              <h2 className="font-display text-3xl leading-tight text-charcoal md:text-4xl">
                A digital presence built around the company.
              </h2>

              <div className="mt-6 space-y-5 text-base leading-7 text-muted md:text-lg">
                <p>
                  REW Website was created for Shri Renuka Engineering Works as
                  a dedicated online presence for the company.
                </p>

                <p>
                  The website brings the company&apos;s information and
                  offerings into a structured digital experience that is easy
                  for visitors to explore.
                </p>

                <p>
                  The project gave me practical experience in translating
                  business requirements into a responsive and visually
                  organized website.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Goal & Approach */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-20 grid gap-10 border-t border-line pt-10 md:grid-cols-2 md:gap-16"
          >
            <div>
              <p className="text-sm tracking-[0.18em] text-muted uppercase">
                03 / Goal
              </p>

              <h2 className="mt-5 font-display text-3xl leading-tight text-charcoal md:text-4xl">
                Create a clear and professional online presence.
              </h2>

              <p className="mt-6 text-base leading-7 text-muted md:text-lg">
                The goal was to create a website that presents the company
                clearly while giving visitors an accessible way to understand
                its work and offerings.
              </p>
            </div>

            <div>
              <p className="text-sm tracking-[0.18em] text-muted uppercase">
                04 / My approach
              </p>

              <h2 className="mt-5 font-display text-3xl leading-tight text-charcoal md:text-4xl">
                Turning information into a simple digital experience.
              </h2>

              <p className="mt-6 text-base leading-7 text-muted md:text-lg">
                I focused on organizing the content into a clean structure,
                maintaining visual consistency, and making the experience
                responsive across different screen sizes.
              </p>
            </div>
          </motion.div>

          {/* Project Page Screenshot */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-20"
          >
            <div className="mb-8 grid gap-8 md:grid-cols-[0.35fr_0.65fr] md:gap-16">
              <div>
                <p className="text-sm tracking-[0.18em] text-muted uppercase">
                  05 / Inside the website
                </p>
              </div>

              <div>
                <h2 className="font-display text-3xl leading-tight text-charcoal md:text-4xl">
                  Designed to showcase real engineering work.
                </h2>

                <p className="mt-5 max-w-2xl text-base leading-7 text-muted md:text-lg">
                  The projects section gives visitors a visual overview of the
                  company&apos;s industrial work, manufacturing capabilities,
                  and engineering activities.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream">
              <img
                src={rewProjects}
                alt="REW Website projects page"
                className="h-auto w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-20 grid gap-10 border-t border-line pt-10 md:grid-cols-[0.35fr_0.65fr] md:gap-16"
          >
            <div>
              <p className="text-sm tracking-[0.18em] text-muted uppercase">
                06 / Tech stack
              </p>
            </div>

            <div>
              <h2 className="font-display text-3xl leading-tight text-charcoal md:text-4xl">
                Built with a simple, practical web stack.
              </h2>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "HTML",
                  "CSS3",
                  "JavaScript",
                  "Formspree",
                  "Google Maps",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-charcoal/10 bg-cream px-4 py-2 text-sm text-charcoal"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Project Links */}
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href="https://shri-renuka-engineering.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
                >
                  Visit Live Website <span>↗</span>
                </a>

                <a
                  href="https://github.com/renugc9922/Shri-Renuka-Engineering"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
                >
                  View GitHub <span>↗</span>
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </section>
    </main>
  );
}

export default REWWebsite;