import { ArrowUpRight, Mail } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { FaGithub } from "react-icons/fa";
import { CiLinkedin } from "react-icons/ci";

const FooterContact = () => {
    const sectionRef = useRef(null);

    // The outer section creates the scroll distance. The inner wrapper stays
    // pinned while the front panel slides away to reveal the footer underneath.
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });
   
    const panelY = useTransform(scrollYProgress, [0, 0.72, 1], ["0%", "-62%", "-100%"]);
    const panelScale = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.98, 0.92]);
    const panelRadius = useTransform(scrollYProgress, [0, 0.72, 1], ["0px", "28px", "40px"]);
    const panelOpacity = useTransform(scrollYProgress, [0.82, 1], [1, 0.25]);
    const footerY = useTransform(scrollYProgress, [0.35, 1], ["34%", "-10%"]);
    const footerOpacity = useTransform(scrollYProgress, [0.35, 0.72], [0.25, 1]);

    return (
        <section id="contact" ref={sectionRef}  style={{ height: "280vh" }} className="relative  shrink-0 bg-background">
            <div className="sticky top-0 h-screen overflow-hidden ">
                <motion.div
                    style={{ y: footerY, opacity: footerOpacity,height:'80vh' }}
                    className="absolute inset-x-0 bottom-0 z-10  bg-background px-6 pb-8 pt-20 sm:px-10 lg:px-16"
                >
                    <div className="mx-auto flex h-full max-w-6xl flex-col justify-between gap-8 py-2">
                        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(20rem,.9fr)]">
                            <div className="max-w-2xl">
                                <p className="mb-5 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-primary">
                                    
                                    Let&apos;s work together
                                </p>
                                <h2 className="text-balance text-4xl font-light leading-[1.05] tracking-tight text-text sm:text-5xl lg:text-6xl">
                                    Have a project in mind?
                                </h2>
                                <p className="mt-5 max-w-lg text-sm leading-7 text-muted sm:text-base">
                                    I&apos;m always open to discussing thoughtful products, interesting interfaces, and opportunities to build something useful.
                                </p>
                                <a
                                    href="mailto:enis_zekiqi@hotmail.com"
                                    className="group mt-7 inline-flex w-fit items-center justify-between gap-4 rounded-full border border-border bg-text px-4 py-2.5 text-sm font-medium text-background transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto sm:min-w-42"
                                >
                                    <span className="flex items-center gap-3">
                                        <Mail size={17} />
                                        Get in touch
                                    </span>
                                    <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>
                            </div>

                            <div className="flex flex-col gap-6 items-end">
                                <div className="w-full border-b border-border pb-8">
                                    <div className="flex flex-col items-end text-center">
                                        <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-primary">Elsewhere</p>
                                        <h3 className="max-w-md text-2xl font-light leading-tight tracking-tight text-text sm:text-3xl">
                                            Find me on social platforms
                                        </h3>
                                        <p className="mt-3 max-w-sm text-sm text-end leading-6 text-muted">
                                            I&apos;m active online and happy to connect, collaborate, or answer any questions.
                                        </p>
                                        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                                            <a
                                                href="https://github.com/EnisZekiqi"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary px-4 py-2.5 text-sm font-medium text-background transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                            >
                                                <FaGithub size={18} />
                                                GitHub
                                            </a>
                                            <a
                                                href="https://www.linkedin.com/in/enis-zekiqi-090b692b9/"
                                                target="_blank"
                                                rel="noreferrer"
                                                className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary px-4 py-2.5 text-sm font-medium text-background transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                            >
                                                <CiLinkedin size={19} />
                                                LinkedIn
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="overflow-hidden border-t border-border pt-4 text-muted">
                            <h2 className="whitespace-nowrap text-[clamp(3.5rem,8.5vw,7.5rem)] font-light leading-none tracking-tighter">
                                LET&apos;S WORK TOGETHER
                            </h2>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    style={{ y: panelY, scale: panelScale, borderRadius: panelRadius, opacity: panelOpacity }}
                    className="absolute inset-0 z-20 flex origin-bottom items-center  bg-primary px-6 py-16 text-background sm:px-10 lg:px-16"
                >
                    <motion.div
                        initial={{ opacity: 0, filter: "blur(12px)" }}
                        whileInView={{ opacity: 1, filter: "blur(0px)" }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="mx-auto w-full max-w-6xl"
                    >
                        <h4 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-background/50">Contact</h4>
                        <h2 className="max-w-4xl text-balance text-5xl font-light leading-[0.95] tracking-tighter sm:text-7xl lg:text-8xl">
                            Have you seen enough?
                            <br />
                            Let&apos;s build something great.
                        </h2>
                        <p className="mt-8 max-w-md text-sm leading-7 text-background/60 sm:text-base">
                            Keep scrolling to reveal the contact details and start a conversation.
                        </p>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default FooterContact;
