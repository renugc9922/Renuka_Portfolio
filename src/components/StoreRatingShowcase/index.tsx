import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function StoreRatingShowcase() {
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
            03
          </span>

          <div>
            <p className="text-xs tracking-[0.16em] text-muted uppercase">
              Assessment Project
            </p>

            <h2 className="mt-3 font-display text-4xl leading-tight text-charcoal md:text-5xl">
              Store Rating Platform
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-muted md:text-lg">
              A full-stack web application for discovering stores, submitting
              ratings, and managing role-based interactions.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["Full Stack", "React", "Node.js", "MySQL"].map((tag) => (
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
            <Link
              to="/projects/store-rating-platform"
              className="inline-flex items-center border-b border-charcoal/30 pb-1 text-sm text-charcoal transition-colors duration-300 hover:border-blush hover:text-rose"
            >
              Case study <span className="ml-2">↗</span>
            </Link>

            <a
              href="https://github.com/renugc9922/store-rating-platform"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center border-b border-charcoal/30 pb-1 text-sm text-charcoal transition-colors duration-300 hover:border-blush hover:text-rose"
            >
              View source <span className="ml-2">↗</span>
            </a>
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
          <div className="flex min-h-[360px] items-center justify-center p-5 md:min-h-[520px] md:p-12">
            <div className="w-full max-w-5xl rounded-[1.5rem] border border-charcoal/10 bg-ivory p-5 md:p-8">
              <div className="flex flex-col gap-5 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className="text-xs tracking-[0.16em] text-muted uppercase">
                    Dashboard
                  </p>

                  <h3 className="mt-2 font-display text-3xl text-charcoal md:text-4xl">
                    Store Rating Platform
                  </h3>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="rounded-full bg-blush/30 px-3 py-1.5 text-charcoal">
                    User
                  </span>

                  <span className="rounded-full border border-charcoal/10 px-3 py-1.5">
                    Admin
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <div className="flex min-h-11 flex-1 items-center rounded-xl border border-charcoal/10 bg-cream px-4 text-sm text-muted">
                  Search stores...
                </div>

                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
                >
                  Rate Store
                </button>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {[
                  { name: "Northstar Market", rating: "4.5", reviews: "128 reviews" },
                  { name: "Luma Home Goods", rating: "4.2", reviews: "86 reviews" },
                  { name: "Harbor Street Cafe", rating: "3.9", reviews: "54 reviews" },
                ].map((store) => (
                  <div
                    key={store.name}
                    className="rounded-xl border border-charcoal/10 bg-cream p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-display text-xl text-charcoal">
                        {store.name}
                      </h4>

                      <span className="text-xs text-muted">Open</span>
                    </div>

                    <div className="mt-6 flex items-center gap-2">
                      <span className="text-sm text-rose">★</span>
                      <span className="text-sm text-charcoal">{store.rating}</span>
                      <span className="text-xs text-muted">{store.reviews}</span>
                    </div>

                    <button
                      type="button"
                      className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
                    >
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default StoreRatingShowcase; 