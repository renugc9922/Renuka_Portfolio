import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function ConnectCTA() {
  return (
    <section className="px-6 pb-24 pt-20 md:px-10 md:pb-32 md:pt-28 lg:px-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-7xl rounded-[2rem] bg-cream px-8 py-16 text-center md:px-16 md:py-20"
      >
        <p className="text-sm tracking-[0.18em] text-muted uppercase">
          06 / Let's connect
        </p>

        <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl leading-tight text-charcoal md:text-6xl">
          Have an idea, opportunity, or just want to say hello?
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-muted md:text-lg">
          I'm always open to meaningful conversations, interesting projects,
          and opportunities to build something useful.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="mailto:renuka.chavan.dev@gmail.com"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
          >
            Say hello <span>↗</span>
          </a>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-blush bg-blush px-6 py-3 text-sm text-charcoal transition-all duration-300 hover:-translate-y-0.5 hover:border-rose hover:bg-rose hover:text-ivory"
          >
            Contact me
          </Link>
        </div>

        <p className="mt-8 font-display text-lg text-charcoal">
          Let's make something thoughtful. <span className="text-blush">♡</span>
        </p>
      </motion.div>
    </section>
  );
}

export default ConnectCTA;