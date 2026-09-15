import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const currentRoles = [
    {
        number: "01",
        title: "Vice Chair",
        organization: "IEEE Student Branch",
        description:
            "Contributing to student-led technical and community activities while helping coordinate initiatives within the IEEE Student Branch.",
    },
    {
        number: "02",
        title: "Student Coordinator",
        organization: "Institution's Innovation Council",
        description:
            "Supporting innovation-focused student activities and coordinating initiatives that encourage students to participate, share ideas, and explore new opportunities.",
    },
];

const previousRoles = [
    {
        number: "03",
        title: "Google Student Ambassador",
        organization: "Google",
        description:
            "Represented student-focused Google programs on campus, engaged with fellow students, and helped promote opportunities to learn and explore Google technologies.",
    },
    {
        number: "04",
        title: "Campus Mantri",
        organization: "GeeksforGeeks",
        description:
            "Promoted coding and learning opportunities among students, supported GfG campus activities, and helped create awareness around programming initiatives.",
    },
];

function RoleList({
    roles,
}: {
    roles: typeof currentRoles;
}) {
    return (
        <div className="border-t border-line">
            {roles.map((role, index) => (
                <motion.article
                    key={role.number}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.08 }}
                    className="grid gap-6 border-b border-line py-8 md:grid-cols-[0.12fr_0.38fr_0.5fr] md:gap-10 md:py-10"
                >
                    <span className="text-sm text-muted">{role.number}</span>

                    <div>
                        <p className="mt-2 font-display text-2xl leading-tight text-charcoal md:text-3xl">
                            {role.organization}
                        </p>

                        <h3 className="font-sans text-sm leading-tight text-charcoal md:text-base">
                            {role.title}
                        </h3>
                    </div>

                    <p className="max-w-2xl text-base leading-7 text-muted">
                        {role.description}
                    </p>
                </motion.article>
            ))}
        </div>
    );
}

function Experience() {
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
                                04 / EXPERIENCE &amp; LEADERSHIP
                            </motion.p>

                            <div>
                                <motion.h1
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.7, delay: 0.1 }}
                                    className="max-w-4xl font-display text-5xl leading-[1.05] tracking-tight text-charcoal md:text-7xl"
                                >
                                    Where I&apos;ve contributed.
                                </motion.h1>

                                <motion.p
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.7, delay: 0.2 }}
                                    className="mt-7 max-w-3xl text-base leading-7 text-muted md:text-lg"
                                >
                                    Alongside my academic journey, I&apos;ve taken on student
                                    leadership and community roles that have helped me learn by
                                    participating, coordinating, and building connections.
                                </motion.p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Currently */}
                <section className="px-6 pb-20 md:px-10 md:pb-28 lg:px-16">
                    <div className="mx-auto max-w-7xl border-t border-line pt-12">
                        <div className="grid gap-10 md:grid-cols-[0.3fr_0.7fr] md:gap-16">
                            <p className="text-xs tracking-[0.18em] text-muted uppercase">
                                Currently
                            </p>

                            <RoleList roles={currentRoles} />
                        </div>
                    </div>
                </section>

                {/* Previously */}
                <section className="px-6 pb-20 md:px-10 md:pb-28 lg:px-16">
                    <div className="mx-auto max-w-7xl border-t border-line pt-12">
                        <div className="grid gap-10 md:grid-cols-[0.3fr_0.7fr] md:gap-16">
                            <p className="text-xs tracking-[0.18em] text-muted uppercase">
                                Previously
                            </p>

                            <RoleList roles={previousRoles} />
                        </div>
                    </div>
                </section>

                {/* Connect */}
                <section className="px-6 pb-24 md:px-10 md:pb-32 lg:px-16">
                    <div className="mx-auto grid max-w-7xl gap-10 border-t border-line pt-12 md:grid-cols-[0.3fr_0.7fr] md:gap-16">
                        <p className="text-xs tracking-[0.18em] text-muted uppercase">
                            LET&apos;S CONNECT
                        </p>

                        <div>
                            <h2 className="max-w-3xl font-display text-4xl leading-tight text-charcoal md:text-5xl">
                                Interested in building something together?
                            </h2>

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

export default Experience;