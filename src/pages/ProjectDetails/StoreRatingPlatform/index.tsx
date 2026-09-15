import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function StoreRatingPlatform() {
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
                02 / Assessment Project
              </p>
            </motion.div>

            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="max-w-4xl font-display text-5xl leading-[1.05] tracking-tight text-charcoal md:text-7xl"
              >
                Store Rating Platform
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="mt-7 max-w-2xl text-base leading-7 text-muted md:text-lg"
              >
                A full-stack web application developed as part of a technical
                assessment, with role-based access for users, store owners,
                and administrators.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="mt-8 flex flex-wrap gap-2"
              >
                {[
                  "React",
                  "Express.js",
                  "MySQL",
                  "Role-Based Access",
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

          {/* Project Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-14 overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream"
          >
            <div className="relative flex min-h-[420px] items-center justify-center px-6 py-16 md:min-h-[560px]">
              <div className="absolute left-[12%] top-[18%] h-32 w-32 rounded-full bg-blush/20 blur-3xl" />
              <div className="absolute bottom-[12%] right-[14%] h-40 w-40 rounded-full bg-charcoal/5 blur-3xl" />

              <div className="relative w-full max-w-4xl">
                <div className="rounded-[1.5rem] border border-charcoal/10 bg-ivory p-6 shadow-sm md:p-10">
                  <div className="flex items-center justify-between border-b border-line pb-5">
                    <div>
                      <p className="font-display text-2xl text-charcoal md:text-3xl">
                        Store Rating
                      </p>
                      <p className="mt-1 text-xs tracking-[0.14em] text-muted uppercase">
                        Full Stack Platform
                      </p>
                    </div>

                    <div className="rounded-full border border-charcoal/10 px-4 py-2 text-xs text-muted">
                      ★ 4.5
                    </div>
                  </div>

                  <div className="mt-8 grid gap-4 md:grid-cols-3">
                    <div className="rounded-2xl border border-charcoal/10 bg-cream p-5">
                      <p className="text-xs tracking-[0.12em] text-muted uppercase">
                        User
                      </p>
                      <p className="mt-3 font-display text-xl text-charcoal">
                        Discover
                      </p>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        Browse stores and submit ratings.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-charcoal/10 bg-cream p-5">
                      <p className="text-xs tracking-[0.12em] text-muted uppercase">
                        Owner
                      </p>
                      <p className="mt-3 font-display text-xl text-charcoal">
                        Manage
                      </p>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        View store activity and ratings.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-charcoal/10 bg-cream p-5">
                      <p className="text-xs tracking-[0.12em] text-muted uppercase">
                        Admin
                      </p>
                      <p className="mt-3 font-display text-xl text-charcoal">
                        Control
                      </p>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        Manage platform-level interactions.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex justify-center">
                  <span className="rounded-full border border-charcoal/10 bg-ivory px-4 py-2 text-xs text-muted">
                    React · Express.js · MySQL
                  </span>
                </div>
              </div>
            </div>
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
                03 / Overview
              </p>
            </div>

            <div className="max-w-3xl">
              <h2 className="font-display text-3xl leading-tight text-charcoal md:text-4xl">
                A role-based platform built around store ratings.
              </h2>

              <div className="mt-6 space-y-5 text-base leading-7 text-muted md:text-lg">
                <p>
                  The application was developed as part of the Roxiler Systems
                  Full Stack Developer technical assessment.
                </p>

                <p>
                  It provides different interactions for users, store owners,
                  and administrators, with the platform centered around store
                  discovery and rating management.
                </p>

                <p>
                  Building the application gave me hands-on experience
                  connecting a React frontend with an Express.js backend and
                  MySQL database.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Core Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-20 grid gap-10 border-t border-line pt-10 md:grid-cols-[0.35fr_0.65fr] md:gap-16"
          >
            <div>
              <p className="text-sm tracking-[0.18em] text-muted uppercase">
                04 / Core features
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <p className="font-display text-2xl text-charcoal">
                  Role-based access
                </p>
                <p className="mt-3 text-base leading-7 text-muted">
                  Separate interactions and permissions for users, store
                  owners, and administrators.
                </p>
              </div>

              <div>
                <p className="font-display text-2xl text-charcoal">
                  Store discovery
                </p>
                <p className="mt-3 text-base leading-7 text-muted">
                  Users can explore stores and interact with the rating
                  experience.
                </p>
              </div>

              <div>
                <p className="font-display text-2xl text-charcoal">
                  Rating system
                </p>
                <p className="mt-3 text-base leading-7 text-muted">
                  Users can submit ratings as part of the platform workflow.
                </p>
              </div>

              <div>
                <p className="font-display text-2xl text-charcoal">
                  Full-stack architecture
                </p>
                <p className="mt-3 text-base leading-7 text-muted">
                  Frontend, backend, authentication, validation, and database
                  layers work together as one application.
                </p>
              </div>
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
                05 / Tech stack
              </p>
            </div>

            <div>
              <h2 className="font-display text-3xl leading-tight text-charcoal md:text-4xl">
                A practical full-stack setup.
              </h2>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  "React",
                  "TypeScript",
                  "Express.js",
                  "Node.js",
                  "MySQL",
                  "JWT",
                  "bcrypt",
                  "REST APIs",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-charcoal/10 bg-cream px-4 py-2 text-sm text-charcoal"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mt-20 border-t border-line pt-10"
          >
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/renugc9922/store-rating-platform"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
              >
                View GitHub ↗
              </a>

              <span className="inline-flex items-center rounded-full border border-charcoal/10 px-6 py-3 text-sm text-muted">
                Runs locally · No live demo
              </span>
            </div>
          </motion.div>

        </div>
      </section>
    </main>
  );
}

export default StoreRatingPlatform;