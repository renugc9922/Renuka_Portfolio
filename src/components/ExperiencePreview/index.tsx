import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const experiences = [
  {
    year: "Current",
    role: "Vice Chair",
    organization: "IEEE Student Branch",
  },
  {
    year: "Current",
    role: "Student Coordinator",
    organization: "Institution's Innovation Council",
  },
  {
    year: "Previous",
    role: "Google Student Ambassador",
    organization: "Google",
  },
  {
    year: "Previous",
    role: "Campus Mantri",
    organization: "GeeksforGeeks",
  },
];

function ExperiencePreview() {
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
              05 / Experience
            </p>
          </motion.div>

          {/* Timeline */}
          <div className="border-t border-line">

            {experiences.map((item, index) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="grid gap-3 border-b border-line py-7 sm:grid-cols-[0.18fr_0.52fr_0.3fr] sm:items-center"
              >
                <span className="text-sm text-muted">
                  {item.year}
                </span>

                <p className="font-display text-xl text-charcoal md:text-2xl">
                  {item.role}
                </p>

                <p className="text-sm text-muted sm:text-right">
                  {item.organization}
                </p>
              </motion.div>
            ))}

          </div>

          {/* View all */}
          <div className="md:col-start-2">
            <Link
              to="/experience"
              className="inline-flex items-center border-b border-charcoal/30 pb-1 text-sm text-charcoal transition-colors duration-300 hover:border-blush hover:text-rose"
            >
              Explore my experience <span className="ml-2">↗</span>
            </Link>
          </div>

        </div>

      </div>
    </section>
  );
}

export default ExperiencePreview;