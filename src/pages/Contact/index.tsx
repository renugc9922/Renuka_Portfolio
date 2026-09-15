import { motion } from "framer-motion";

const contactLinks = [
    {
        label: "Email",
        value: "renuka.chavan.dev@gmail.com",
        href: "mailto:renuka.chavan.dev@gmail.com",
    },
    {
        label: "GitHub",
        value: "github.com/renugc9922",
        href: "https://github.com/renugc9922",
        external: true,
    },
    {
        label: "LinkedIn",
        value: "LinkedIn",
        href: "https://www.linkedin.com/in/renuka-chavan5102005/",
        external: true,
    },
    {
        label: "Resume",
        value: "Resume",
        href: "/resume.pdf",
        external: true,
    },
];

function Contact() {
    return (
        <main>
            <section className="px-6 pb-24 pt-16 md:px-10 md:pb-32 md:pt-24 lg:px-16">
                <div className="mx-auto max-w-7xl">
                    <div className="grid gap-14 md:grid-cols-[0.42fr_0.58fr] md:gap-20 lg:gap-28">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            <p className="text-sm tracking-[0.18em] text-muted uppercase">
                                05 / LET&apos;S CONNECT
                            </p>

                            <h1 className="mt-6 max-w-xl font-display text-5xl leading-[1.05] tracking-tight text-charcoal md:text-7xl">
                                Let&apos;s build something meaningful.
                            </h1>

                            <p className="mt-7 max-w-lg text-base leading-7 text-muted md:text-lg">
                                I&apos;m always open to interesting projects, conversations, and
                                opportunities where I can learn, contribute, and build
                                something meaningful.
                            </p>

                            <p className="mt-10 font-display text-xl text-charcoal">
                                Curious by nature <span className="text-blush">♡</span>
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="self-end"
                        >
                            <div className="border-t border-line">
                                {contactLinks.map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        target={link.external ? "_blank" : undefined}
                                        rel={link.external ? "noopener noreferrer" : undefined}
                                        className="group flex items-center justify-between gap-6 border-b border-line py-6 text-charcoal transition-colors duration-300 hover:text-rose md:py-7"
                                    >
                                        <span className="min-w-0">
                                            <span className="block text-xs tracking-[0.16em] text-muted uppercase transition-colors duration-300 group-hover:text-rose">
                                                {link.label}
                                            </span>

                                            <span className="mt-2 block break-words text-base md:text-lg">
                                                {link.value}
                                                {link.label === "Resume" && (
                                                    <span className="ml-1">↗</span>
                                                )}
                                            </span>
                                        </span>

                                        <span className="shrink-0 text-xl text-blush transition-transform duration-300 group-hover:translate-x-1">
                                            →
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    <div className="mt-20 border-t border-line pt-6 text-sm text-muted">
                        Always curious. Always building. <span className="text-blush">♡</span>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default Contact;