import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Languages",
    skills: ["Java", "JavaScript", "Python", "HTML", "CSS"],
  },
  {
    title: "Development",
    skills: ["Full Stack Development", "Web Applications", "REST APIs"],
  },
  {
    title: "Database",
    skills: ["MySQL"],
  },
  {
    title: "Currently learning",
    skills: ["Spring Boot", "React", "TypeScript"],
  },
];

function Skills() {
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
              04 / Skills
            </p>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid gap-0 border-t border-line sm:grid-cols-2"
          >
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="border-b border-line py-7 sm:pr-8"
              >
                <p className="text-xs tracking-[0.16em] text-muted uppercase">
                  {group.title}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-2 gap-y-1">
                  {group.skills.map((skill, index) => (
                    <span
                      key={skill}
                      className="text-base text-charcoal"
                    >
                      {skill}
                      {index < group.skills.length - 1 && (
                        <span className="ml-2 text-blush">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Skills;
