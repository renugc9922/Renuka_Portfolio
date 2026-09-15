import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const projects = [
  {
    number: "01",
    title: "REW Website",
    route: "/projects/rew-website",
    category: "Client Website",
    description:
      "A modern, responsive corporate website developed for Shri Renuka Engineering Works, showcasing its engineering services, manufacturing capabilities, infrastructure, achievements, careers, and contact information.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    number: "02",
    title: "KumbhAI",
    route: "/projects/kumbhai",
    category: "Hackathon Project",
    description:
      "An AI-powered crowd management system designed to make large-scale religious gatherings safer, smoother, and more organized.",
    tags: ["AI", "Crowd Management", "Web Application"],
  },
  {
    number: "03",
    title: "Store Rating Platform",
    route: "/projects/store-rating-platform",
    category: "Assessment Project",
    description:
      "A full-stack web application for discovering stores, submitting ratings, and managing role-based interactions.",
    tags: ["Full Stack", "React", "Node.js", "MySQL"],
  },
  {
    number: "04",
    title: "Ink-Spire",
    route: "/projects/ink-spire",
    category: "Virtual Internship Project",
    description:
      "An interactive AI-powered storytelling application created to help users develop ideas, shape narratives, and explore creative writing with AI.",
    tags: ["AI", "Web Application", "Creative Tech"],
  },
];

function FeaturedWork() {
  return (
    <section className="px-6 py-20 md:px-10 md:py-28 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="grid gap-8 md:grid-cols-[0.35fr_0.65fr] md:gap-16">
          <p className="text-sm tracking-[0.18em] text-muted uppercase">
            03 / Selected work
          </p>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="font-display text-4xl leading-tight text-charcoal md:text-5xl"
            >
              Things I've built, explored & learned from.
            </motion.h2>
          </div>
        </div>

        {/* Projects */}
        <div className="mt-14 border-t border-line">
          {projects.map((project, index) => (
            <motion.div
              key={project.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className="group border-b border-line py-8 md:py-10"
            >
              <Link
                to={project.route}
                className="grid gap-6 md:grid-cols-[0.12fr_0.48fr_0.3fr_0.1fr] md:items-center"
              >
                <span className="text-sm text-muted">
                  {project.number}
                </span>

                <div>
                  <p className="mb-2 text-xs tracking-[0.14em] text-muted uppercase">
                    {project.category}
                  </p>

                  <h3 className="font-display text-2xl text-charcoal transition-colors duration-300 group-hover:text-rose md:text-3xl">
                    {project.title}
                  </h3>
                </div>

                <div>
                  <p className="text-sm leading-6 text-muted">
                    {project.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-charcoal/10 px-3 py-1 text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="text-xl text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-rose">
                  ↗
                </span>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View all */}
        <div className="mt-8">
          <Link
            to="/projects"
            className="inline-flex items-center border-b border-charcoal/30 pb-1 text-sm text-charcoal transition-colors duration-300 hover:border-blush hover:text-rose"
          >
            View all projects <span className="ml-2">↗</span>
          </Link>
        </div>

      </div>
    </section>
  );
}

export default FeaturedWork;