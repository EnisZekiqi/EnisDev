import { motion } from "framer-motion";

const AboutMe = () => {

  const wordContainerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.25,
    },
  },
};

const wordVariants = {
    hidden: {
        opacity: 0,
        y: 10,
        filter: "blur(4px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.35,
            ease: "easeOut",
        },
    }
}

  const about = "I build products from the database to the last pixel. I care about details people feel but never notice, and I would rather ship something calm and clear than something loud."

    return ( 
        <motion.section
        variants={wordContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      id="about"
        className="relative flex flex-col items-center  justify-center gap-8 px-6 py-24 text-center ">
           <div aria-hidden="true" className="pointer-events-none absolute -top-2 text-[120px] leading-none text-primary/20 sm:-top-4 sm:text-[160px]">“</div>
            <motion.h1
            variants={wordContainerVariants}
            className="relative max-w-5xl text-3xl font-light leading-tight tracking-tight text-text text-balance sm:text-5xl sm:leading-[1.15]">
            {about.split(" ").map((text,index)=>(
              <motion.span key={index} variants={wordVariants} className="inline-block mr-2">{text}</motion.span>
            ))}
          </motion.h1>
            <motion.div
            variants={wordVariants}
            className="space-y-1.5">
            <span className="mx-auto mb-3 block h-px w-16 bg-primary"></span>
            <h2 className="text-base font-medium text-text">Enis Zekiqi</h2>
            <p className="text-sm text-text/60">Full Stack Developer</p>
            </motion.div>
        </motion.section>
     );
}
 
export default AboutMe;