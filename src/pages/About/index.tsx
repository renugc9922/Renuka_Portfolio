import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const technologies = [
    "Java",
    "JavaScript",
    "React",
    "TypeScript",
    "Spring Boot",
    "REST APIs",
    "MySQL",
    "Full Stack Web Development",
];

const currentFocus = [
    "Building full-stack projects",
    "Learning Spring Boot",
    "Improving Java development skills",
    "Exploring better ways to design and build web applications",
    "Preparing for the transition from college to industry",
];

function About() {
    return (
        <main>
            {/* Introduction */}
            <section className="px-6 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24 lg:px-16">
                <div className="mx-auto max-w-7xl">
                    <div className="grid gap-8 md:grid-cols-[0.35fr_0.65fr] md:gap-16">
                        <motion.p
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-sm tracking-[0.18em] text-muted uppercase"
                        >
                            03 / ABOUT ME
                        </motion.p>

                        <div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 0.1 }}
                                className="max-w-4xl font-display text-5xl leading-[1.05] tracking-tight text-charcoal md:text-7xl"
                            >
                                Building things with curiosity.
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 0.2 }}
                                className="mt-7 max-w-3xl text-base leading-7 text-muted md:text-lg"
                            >
                                I&apos;m Renuka Chavan, a final-year B.Tech student specializing
                                in Computer Science and Engineering with a focus on Artificial
                                Intelligence &amp; Data Science. I&apos;m currently growing into a
                                Full Stack Developer, with a particular interest in building
                                thoughtful, practical web applications.
                            </motion.p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who I am */}
            <section className="px-6 pb-20 md:px-10 md:pb-28 lg:px-16">
                <div className="mx-auto grid max-w-7xl gap-10 border-t border-line pt-12 md:grid-cols-[0.3fr_0.7fr] md:gap-16">
                    <p className="text-xs tracking-[0.18em] text-muted uppercase">
                        01 / WHO I AM
                    </p>

                    <p className="max-w-3xl text-base leading-7 text-charcoal md:text-lg">
                        I&apos;m a final-year B.Tech student in Computer Science &amp; Engineering
                        (AI &amp; Data Science) at Shree Siddheshwar Women&apos;s College of
                        Engineering, Solapur. I&apos;m interested in full-stack development
                        and enjoy learning by building projects, with a focus on practical
                        problem-solving and continuous learning.
                    </p>
                </div>
            </section>

            {/* What I am exploring */}
            <section className="px-6 pb-20 md:px-10 md:pb-28 lg:px-16">
                <div className="mx-auto grid max-w-7xl gap-10 border-t border-line pt-12 md:grid-cols-[0.3fr_0.7fr] md:gap-16">
                    <div>
                        <p className="text-xs tracking-[0.18em] text-muted uppercase">
                            02 / WHAT I&apos;M EXPLORING
                        </p>

                        <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
                            Areas I&apos;m currently working with and learning through projects.
                        </p>
                    </div>

                    <div className="grid gap-px overflow-hidden rounded-[1.5rem] border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2">
                        {technologies.map((technology, index) => (
                            <div key={technology} className="bg-ivory p-6 md:p-7">
                                <p className="text-sm text-muted">
                                    {String(index + 1).padStart(2, "0")}
                                </p>

                                <p className="mt-4 font-display text-2xl text-charcoal">
                                    {technology}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Beyond code */}
            <section className="px-6 pb-20 md:px-10 md:pb-28 lg:px-16">
                <div className="mx-auto grid max-w-7xl gap-10 border-t border-line pt-12 md:grid-cols-[0.3fr_0.7fr] md:gap-16">
                    <p className="text-xs tracking-[0.18em] text-muted uppercase">
                        03 / BEYOND CODE
                    </p>

                    <div>
                        <p className="max-w-2xl text-base leading-7 text-charcoal md:text-lg">
                            Away from code, I enjoy baking, painting, travelling, and
                            watching K-dramas.
                        </p>
                    </div>
                </div>
            </section>

            {/* Education */}
            <section className="px-6 pb-20 md:px-10 md:pb-28 lg:px-16">
                <div className="mx-auto grid max-w-7xl gap-10 border-t border-line pt-12 md:grid-cols-[0.3fr_0.7fr] md:gap-16">
                    <p className="text-xs tracking-[0.18em] text-muted uppercase">
                        04 / EDUCATION
                    </p>

                    <div>
                        <p className="text-xs tracking-[0.16em] text-muted uppercase">
                            B.Tech
                        </p>

                        <h2 className="mt-3 max-w-2xl font-display text-3xl leading-tight text-charcoal md:text-4xl">
                            Computer Science &amp; Engineering (AI &amp; Data Science)
                        </h2>

                        <p className="mt-5 text-base leading-7 text-charcoal">
                            Shree Siddheshwar Women&apos;s College of Engineering, Solapur
                        </p>

                        <p className="mt-2 text-sm text-muted">DBATU University</p>
                    </div>
                </div>
            </section>

            {/* Currently */}
            <section className="px-6 pb-20 md:px-10 md:pb-28 lg:px-16">
                <div className="mx-auto grid max-w-7xl gap-10 border-t border-line pt-12 md:grid-cols-[0.3fr_0.7fr] md:gap-16">
                    <p className="text-xs tracking-[0.18em] text-muted uppercase">
                        05 / CURRENTLY
                    </p>

                    <ul className="max-w-3xl divide-y divide-line border-y border-line">
                        {currentFocus.map((item) => (
                            <li
                                key={item}
                                className="py-4 text-base leading-7 text-charcoal md:text-lg"
                            >
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* Let&apos;s connect */}
            <section className="px-6 pb-24 md:px-10 md:pb-32 lg:px-16">
                <div className="mx-auto grid max-w-7xl gap-10 border-t border-line pt-12 md:grid-cols-[0.3fr_0.7fr] md:gap-16">
                    <p className="text-xs tracking-[0.18em] text-muted uppercase">
                        06 / LET&apos;S CONNECT
                    </p>

                    <div>
                        <p className="max-w-2xl text-base leading-7 text-charcoal md:text-lg">
                            I&apos;m always open to interesting projects, conversations, and
                            opportunities where I can learn, contribute, and build something
                            meaningful.
                        </p>

                        <Link
                            to="/contact"
                            className="mt-7 inline-flex items-center border-b border-charcoal/30 pb-1 text-sm text-charcoal transition-colors duration-300 hover:border-blush hover:text-rose"
                        >
                            Get in touch <span className="ml-2">↗</span>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
export default About