import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import inkspireHome from "../../../assets/Ink-spire/inkspire-home.png";
import inkspireDashboard from "../../../assets/Ink-spire/inkspire-dashboard.png";
import inkspireCreateStory from "../../../assets/Ink-spire/inkspire-create-story.png";

function InkSpire() {
  const features = [
    {
      number: "01",
      title: "AI-Assisted Storytelling",
      description:
        "Generate and develop story content with AI while keeping the creative direction in the writer's hands.",
    },
    {
      number: "02",
      title: "Interactive Writing",
      description:
        "Build and continue narratives dynamically instead of treating writing as a one-way process.",
    },
    {
      number: "03",
      title: "Creative Assistance",
      description:
        "Explore ideas, characters, story directions, and possibilities while developing a narrative.",
    },
    {
      number: "04",
      title: "Narrative Development",
      description:
        "Support continuity and progression as a story grows from an initial idea into a larger narrative.",
    },
  ];

  return (
    <main>
      {/* Hero */}
      <section className="px-6 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm uppercase tracking-[0.18em] text-muted">
              04 / AI PROJECT
            </p>

            <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div>
                <h1 className="font-display text-5xl leading-[0.95] text-charcoal md:text-7xl lg:text-8xl">
                  Ink-Spire
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-7 text-muted md:text-lg">
                  An AI-powered storytelling platform designed to make creative
                  writing more interactive, collaborative, and dynamic.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.12em] text-muted">
                <span className="rounded-full border border-line px-4 py-2">
                  AI
                </span>
                <span className="rounded-full border border-line px-4 py-2">
                  Web Application
                </span>
                <span className="rounded-full border border-line px-4 py-2">
                  Creative Tech
                </span>
              </div>
            </div>
          </motion.div>

          {/* Hero Screenshot */}
          <motion.div
            className="mt-12 overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream shadow-sm md:mt-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <img
              src={inkspireHome}
              alt="Ink-Spire landing page"
              className="h-auto w-full"
            />
          </motion.div>

          {/* Links */}
          <div className="mt-6 flex flex-wrap items-center gap-6 text-sm">
            <a
              href="https://ink-spire-grs6hxh4u-renukas-projects-91cfcc1d.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
            >
              Visit Live Website
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="https://github.com/renugc9922/Ink-Spire"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
            >
              View on GitHub
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="border-t border-line px-6 py-16 md:px-10 md:py-24 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[180px_1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-muted">
              01 / OVERVIEW
            </p>
          </div>

          <div className="max-w-3xl">
            <h2 className="font-display text-4xl leading-tight text-charcoal md:text-5xl">
              What if writing could feel like a conversation?
            </h2>

            <p className="mt-6 text-base leading-7 text-muted md:text-lg">
              Ink-Spire explores the idea of an AI-assisted creative writing
              experience where writers can develop stories interactively. The
              platform combines a modern web interface with AI assistance to
              help turn ideas into evolving narratives.
            </p>

            <p className="mt-5 text-base leading-7 text-muted md:text-lg">
              Built during the Infosys Virtual Internship, the project focuses
              on making storytelling more engaging while giving writers room
              to guide the direction of their own stories.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-line bg-cream/50 px-6 py-16 md:px-10 md:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-[180px_1fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-muted">
                02 / WHAT IT DOES
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {features.map((feature, index) => (
                <motion.article
                  key={feature.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="rounded-[1.5rem] border border-charcoal/10 bg-ivory p-7"
                >
                  <span className="text-xs tracking-[0.16em] text-muted">
                    {feature.number}
                  </span>

                  <h3 className="mt-5 font-display text-2xl text-charcoal">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-muted">
                    {feature.description}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Inside Ink-Spire */}
      <section className="px-6 py-16 md:px-10 md:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-[180px_1fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.18em] text-muted">
                03 / INSIDE INK-SPIRE
              </p>
            </div>

            <div>
              <h2 className="font-display text-4xl text-charcoal md:text-5xl">
                From idea to story.
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
                The interface takes the writer through a simple creative
                journey — returning to existing stories, creating something
                new, and defining the direction before writing begins.
              </p>

              {/* Dashboard */}
              <motion.figure
                className="mt-10 overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src={inkspireDashboard}
                  alt="Ink-Spire dashboard"
                  className="h-auto w-full"
                  loading="lazy"
                />

                <figcaption className="border-t border-charcoal/10 px-6 py-5 text-sm text-muted">
                  <span className="font-medium text-charcoal">
                    The writing workspace
                  </span>{" "}
                  — a personalized space to return to stories and begin new
                  ones.
                </figcaption>
              </motion.figure>

              {/* Create Story */}
              <motion.figure
                className="mt-8 overflow-hidden rounded-[2rem] border border-charcoal/10 bg-cream"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6 }}
              >
                <img
                  src={inkspireCreateStory}
                  alt="Ink-Spire create story interface"
                  className="h-auto w-full"
                  loading="lazy"
                />

                <figcaption className="border-t border-charcoal/10 px-6 py-5 text-sm text-muted">
                  <span className="font-medium text-charcoal">
                    Craft Your Story
                  </span>{" "}
                  — choose the genre, tone, writing style, point of view, and
                  premise before starting.
                </figcaption>
              </motion.figure>
            </div>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="border-t border-line bg-cream/50 px-6 py-16 md:px-10 md:py-24 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[180px_1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.18em] text-muted">
              04 / TECHNOLOGY
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-charcoal/10 bg-ivory p-7">
              <p className="text-xs uppercase tracking-[0.14em] text-muted">
                Frontend
              </p>
              <p className="mt-4 font-display text-2xl text-charcoal">
                React · TypeScript
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                A responsive web interface focused on a clean and interactive
                writing experience.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-charcoal/10 bg-ivory p-7">
              <p className="text-xs uppercase tracking-[0.14em] text-muted">
                Styling
              </p>
              <p className="mt-4 font-display text-2xl text-charcoal">
                Tailwind CSS
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                Utility-first styling used to build the application's modern
                and responsive UI.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-charcoal/10 bg-ivory p-7">
              <p className="text-xs uppercase tracking-[0.14em] text-muted">
                Backend
              </p>
              <p className="mt-4 font-display text-2xl text-charcoal">
                Node.js · Express.js
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                Backend technologies supporting the application's web
                functionality and services.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-charcoal/10 bg-ivory p-7">
              <p className="text-xs uppercase tracking-[0.14em] text-muted">
                AI
              </p>
              <p className="mt-4 font-display text-2xl text-charcoal">
                AI / LLM
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                AI assistance is integrated into the storytelling workflow to
                support creative development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Explore */}
      <section className="px-6 py-16 md:px-10 md:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-charcoal px-7 py-10 text-ivory md:px-12 md:py-14">
          <p className="text-sm uppercase tracking-[0.18em] text-ivory/60">
            05 / EXPLORE
          </p>

          <div className="mt-6 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 className="font-display text-4xl md:text-5xl">
                Read the story behind the build.
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-6 text-ivory/65 md:text-base">
                Explore the live project or take a closer look at the code and
                implementation on GitHub.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://ink-spire-grs6hxh4u-renukas-projects-91cfcc1d.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
              >
                Live Website <span>→</span>
              </a>

              <a
                href="https://github.com/renugc9922/Ink-Spire"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
              >
                GitHub <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Back */}
      <section className="px-6 pb-16 md:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-charcoal"
          >
            <span className="transition-transform group-hover:-translate-x-1">
              ←
            </span>
            Back to selected work
          </Link>
        </div>
      </section>
    </main>
  );
}

export default InkSpire;