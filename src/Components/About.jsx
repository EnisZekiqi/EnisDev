import { motion } from "motion/react";

const About = () => {
  const containerVariants = {
    hidden: { opacity: 1 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.02, delayChildren: 0.5 * i },
    }),
  };

  const letterVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const text =
    "I am a full-stack developer and designer based in Vushtrri, Kosovo. I build modern, interactive websites and applications, working across both frontend and backend technologies.";

  const aboutPoints = [
    {
      title: "Full-Stack Development",
      description: "Building responsive applications across the frontend and backend.",
    },
    {
      title: "User-Centered Design",
      description: "Creating clear, intuitive, and enjoyable digital experiences.",
    },
    {
      title: "Modern Technologies",
      description: "Working with React, Express.js, PostgreSQL, and other modern tools.",
    },
    {
      title: "Continuous Growth",
      description: "Learning, refining my process, and delivering thoughtful, reliable work.",
    },
  ];


  return (
    <div id="about" className="relative flex flex-col items-center justify-center w-full mt-[15%]">
      <p className="text-[#66666e] dark:text-[#757575] font-normal text-lg uppercase text-center mb-12">
        About Me
      </p>

      {/* Abstract Animated Background Shapes */}
      <div className="absolute inset-0 z-0 flex justify-center items-center opacity-30">
       <motion.div
  className="w-20 h-20 sm:w-40 sm:h-40 rounded-full bg-gradient-to-r 
             from-blue-800 to-purple-800 blur-lg 
             dark:from-blue-500 dark:to-purple-500"
  animate={{ scale: [1, 1.2, 1] }}
  transition={{ duration: 5, repeat: Infinity }}
/>
<motion.div
  className="w-32 h-32 rounded-full bg-gradient-to-r 
             from-green-800 to-cyan-800 blur-lg absolute top-10 left-[20%] 
             dark:from-green-500 dark:to-cyan-500"
  animate={{ x: [0, 10, -10, 0] }}
  transition={{ duration: 6, repeat: Infinity }}
/>

      </div>

      {/* Text Animation */}
      <div className="flex flex-col lg:flex-row justify-between items-center gap-12 lg:gap-0 w-full p-8">
        <motion.p
        className="relative text-md md:text-lg z-[100] text-start lg:text-2xl font-medium mt-1 w-[80%] lg:w-[50%] text-black dark:text-[#fff] "
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {text.split("").map((char, index) => (
          <motion.span key={index} variants={letterVariants}>
            {char}
          </motion.span>
        ))}
        
      </motion.p>

        <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{once:true}}
        className="flex flex-col items-start h-full gap-4 justify-around">
          {aboutPoints.map((item, index) => (
            <motion.div
            variants={letterVariants}
            className="flex items-center gap-4" key={item.title}>
              <span className="text-[#93A9E2]/50 dark:text-[#93A9E2]  text-3xl">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-medium text-black dark:text-white">{item.title}</h3>
                <p className="mt-1 max-w-xs text-sm text-black/60 dark:text-white/60">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
      
    </div>
  );
};

export default About;
