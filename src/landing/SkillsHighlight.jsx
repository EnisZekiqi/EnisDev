import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { AiFillSecurityScan } from "react-icons/ai";
import { FaReact, FaTools } from "react-icons/fa";
import { SiFramer, SiNodedotjs, SiPostgresql } from "react-icons/si";
const skills = [
    {
        title: "Frontend Development",
        icon: <FaReact className="text-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.7)]" />,
        description: "Building responsive and accessible web interfaces.",
        technologies: ["React", "JavaScript", "HTML", "CSS"]
    },
    {
        title: "Backend Development",
        icon: <SiNodedotjs className="text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.7)]" />,
        description: "Building scalable server-side applications and APIs.",
        technologies: ["Express.js", "Node.js"]
    },
    {
        title: "Motion Design",
        icon: <SiFramer className="text-purple-500 drop-shadow-[0_0_10px_rgba(139,92,246,0.7)]" />,
        description: "Adding expressive motion and interactions to interfaces.",
        technologies: ["Framer Motion", "CSS Transitions", "Scroll Effects"]
    },
    {
        title: "Database Tools",
        icon: <SiPostgresql className="text-primary drop-shadow-[0_0_10px_hsl(var(--primary)/0.7)]"/>,
        description: "Using modern tools to support an efficient workflow.",
        technologies: ["Drizzle ORM", "Postgresql", "Transactions"]
    },
    {
        title: "Server Security",
        description: "Tools and best practices for optimized development.",
        icon: <AiFillSecurityScan className="text-emerald-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.7)]" />,
        technologies: ["CORS", "CSRF", "HELMET","Rate Limiting","Zod Validation"],
    },
    {
        title: "Additional Tools",
        description: "Tools and best practices for optimized development.",
        icon: <FaTools className="text-yellow-400 drop-shadow-[0_0_10px_rgba(234,179,8,0.7)]" />,
        technologies: ["Git", "node-cron", "Socket.io","Zustand"],
    },
];

const SkillsHighlights = () => {
    const skillsRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const { scrollYProgress } = useScroll({
        target: skillsRef,
        offset: ["start start", "end end"],
    });

    useMotionValueEvent(scrollYProgress, "change", (progress) => {
        const nextIndex = Math.min(
            skills.length - 1,
            Math.floor(progress * skills.length)
        );

        setActiveIndex(nextIndex);
    });

    const activeSkill = skills[activeIndex];

    return ( 
        <section id="skills" ref={skillsRef} className="relative min-h-[320vh] pb-24">
            <div className="sticky top-0 flex min-h-screen items-center overflow-hidden px-6 py-6 md:py-24">
                <div className="mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
                    <motion.div
                    initial={{ opacity: 0, filter: "blur(12px)" }}
                    whileInView={{ opacity: 1, filter: "blur(0px)" }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-4">
                        <h4 className="text-primary text-pretty">What about skills</h4>
                        <h1 className="max-w-xl text-balance text-4xl font-light text-text sm:text-5xl">
                            Here are the technologies i use
                        </h1>
                        <p className="max-w-md text-muted">
                            Scroll through the process to explore the tools and capabilities behind each part of the work.
                        </p>
                    </motion.div>

<div className="md:gap-14">
  <div className="relative flex flex-col gap-4">
    <motion.div
      aria-hidden
      className="absolute left-4 top-4 bottom-4 z-0 w-px origin-top bg-primary/30"
      style={{ scaleY: scrollYProgress }}
    />

    {skills.map((skill, index) => {
      const isActive = index === activeIndex;

      return (
        <motion.div
          key={skill.title}
          animate={{ opacity: isActive ? 1 : 0.42 }}
          transition={{ duration: 0.4 }}
          className="relative flex items-start gap-5 py-3"
        >
          <span
            className={`relative z-10 mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border text-xs transition-colors duration-300 ${
              isActive
                ? "border-primary bg-primary text-background"
                : "border-border bg-surface/50 text-muted"
            }`}
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0 flex-1">
            <span className="flex items-center gap-3 text-3xl font-light text-text sm:text-4xl">
              <span className="text-primary">{skill.icon}</span>
              {skill.title}
            </span>

            <motion.div
              initial={false}
              animate={{ height: isActive ? "auto" : 0, opacity: isActive ? 1 : 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              aria-hidden={!isActive}
              className="overflow-hidden"
            >
              {/* spacing lives INSIDE so collapsed items add no gap */}
              <div className="max-w-xl space-y-3 pt-4">
                <p className="text-sm sm:text-base leading-relaxed text-muted">{skill.description}</p>
                <div className="flex flex-wrap gap-2">
                  {skill.technologies.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs sm:text-sm font-medium text-text/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      );
    })}
  </div>
</div>
                </div>
            </div>
        </section>
     );
}
 
export default SkillsHighlights ;
