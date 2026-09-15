import { motion } from "framer-motion";

import ProjectShowcase from "../../components/ProjectShowcase";
import KumbhAIShowcase from "../../components/KumbhAIShowcase";
import StoreRatingShowcase from "../../components/StoreRatingShowcase";
import NarrativeFlowShowcase from "../../components/InkSpireShowcase";

function Projects() {
  return (
    <main>
      {/* Projects Header */}
      <section className="px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-[0.35fr_0.65fr] md:gap-16">

            {/* Section Label */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-sm tracking-[0.18em] text-muted uppercase"
            >
              02 / SELECTED WORK
            </motion.p>

            {/* Heading */}
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="max-w-4xl font-display text-5xl leading-[1.05] tracking-tight text-charcoal md:text-7xl"
              >
                Things I've built.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="mt-7 max-w-2xl text-base leading-7 text-muted md:text-lg"
              >
                A collection of client work, hackathon builds, internship
                projects, and full-stack experiments — each one shaped by
                curiosity, problem-solving, and a lot of learning along the
                way.
              </motion.p>
            </div>

          </div>
        </div>
      </section>

      {/* Project Showcase */}
      <ProjectShowcase />

      {/* KumbhAI Showcase */}
      <KumbhAIShowcase />

      {/* Store Rating Showcase */}
      <StoreRatingShowcase />

      {/* NarrativeFlow Showcase */}
      <NarrativeFlowShowcase />
    </main>
  );
}

export default Projects;