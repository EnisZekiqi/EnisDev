import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "../utils/ThemeToggle";
import { useState } from "react";
import { SiExpress, SiPostgresql } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import tanstack from '../assets/tanstack.svg'
import react from '../assets/react.svg'
import nextjs from '../assets/nextjsv2.svg'
import React from "react";
const HeroSectionV3 = () => {

const [menuOpen, setMenuOpen] = useState(false)

    const toggleMenu = () => {
        setMenuOpen(prev =>!(prev))
    }


 return (
  <section
     id="home"
     className="
        relative min-h-screen wrapper flex items-center justify-start overflow-hidden px-6
        bg-[radial-gradient(circle_at_center,theme(colors.white),theme(colors.gray.100)_20%)]
        dark:bg-[radial-gradient(circle_at_center,#050505,#000_20%)]
      "
    >
      {/* 🔵 Layer 1: Grid lines */}
      <div
        className={`
          absolute inset-0 z-0
          bg-[repeating-linear-gradient(-95deg,rgba(0,0,0,0.04)_0,rgba(0,0,0,0.04)_0.5px,transparent_1px,transparent_20px)]
          dark:bg-[repeating-linear-gradient(-95deg,rgba(255,255,255,0.04)_0,rgba(255,255,255,0.04)_0.5px,transparent_1px,transparent_20px)]
          ${menuOpen ? '':'animate-gridMove'}
        `}
      ></div>
  <div
       className={`
        top-light
          absolute top-0 left-0 w-[90%] h-[35%] z-5
          bg-[conic-gradient(from_180deg_at_50%_50%,rgba(0,255,200,0.15),rgba(0,150,255,0.1),rgba(255,0,200,0.1),rgba(0,255,200,0.15))]
          blur-[80px]
          mix-blend-hard-light
          opacity-60
          ${menuOpen ? '':'animate-auroraWave'}
        `}
        style={{ animationPlayState: menuOpen ? "paused" : "running" }}
      ></div>
      {/* 🌈 Layer 2: Side glow */}
      <div
        className={`
          absolute top-0 bottom-0 left-[-10%] right-[-10%] z-1
          bg-[radial-gradient(circle_at_20%_center,rgba(0,255,200,0.02),transparent_40%),radial-gradient(circle_at_80%_center,rgba(0,255,200,0.04),transparent_40%)]
          blur-[40px]
           ${menuOpen ? '':'animate-glow'}
          
        `}
      ></div>

      {/* 🌈 Layer 3: Aurora top wave */}

      {/* 🔽 Bottom fade-out mask */}
      <div
        className="
          absolute bottom-0 w-full h-[25%] z-20
          bg-gradient-to-b from-transparent to-white
          dark:to-black
          pointer-events-none
        "
      ></div>

      {/* ====== Content ====== */}
      <Navbar menuOpen={menuOpen} toggleMenu={toggleMenu} />

      {/* 🔙 Large faded background text */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.5, delay: 0.7 } }}
        className="absolute z-[100] blur-xs sm:blur-sm"
      >
        <h2
          className="
            text-[15vw] sm:text-[13vw] font-bold opacity-80 sm:opacity-20 
            text-start pointer-events-none select-none 
            text-gray-800 dark:text-white/20 leading-tight text-balance
          "
        >
          Dev Story in Code
        </h2>
      </motion.div>

      {/* 🔠 Main Heading */}
     <motion.h1
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  className="relative uppercase  z-10 text-[7.5vw] sm:text-[6.3vw] font-extrabold text-black dark:text-white/80 text-start flex flex-col leading-[0.9]"
>
  <span className="mb-4">
    Full
    <em className="lowercase italic text-[7vw] sm:text-[6vw] font-light ml-1 ">stack</em>
  </span>
  <span>Developer</span>
</motion.h1>



      {/* 🔻 Triangle element */}

      {/* 📦 Bottom-right stats */}
        <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y:0,transition: { duration: 0.5, delay: 0.2 } }}
        className="
          absolute bottom-[70%] right-[35%]  dark:bg-transparent sm:right-[20%] flex gap-4 p-4 rounded-xl  z-30 text-sm
        "
      >
        <img src={react}  className="hidden md:block w-10 h-10 sm:w-20 sm:h-20" alt="" />
      </motion.div>
       <motion.div
       initial={{ opacity: 0, y: 20 }}
       animate={{ opacity: 1,y:0, transition: { duration: 0.5, delay: 0.4 } }}
        className="
          absolute bottom-[55%]  dark:bg-transparent right-12 flex gap-4 p-4 rounded-xl  z-30 text-sm
        "
      >
        <img src={tanstack} className="hidden md:block w-14 h-14 sm:w-24 sm:h-24 rotate-15 invert dark:invert-0"  alt="" />
      </motion.div>
      <motion.div
      initial={{ opacity: 0 ,y:20}}
      animate={{ opacity: 1, y:0,transition: { duration: 0.5, delay: 0.55 } }}
        className="
          absolute bottom-[30%]  dark:bg-transparent right-[20%] sm:bottom-[35%] sm:right-[15%]  flex gap-4 p-4 rounded-xl  z-30 text-sm
        "
      >
        <img src={nextjs} className="hidden md:block w-10 h-10 sm:w-20 sm:h-20 -rotate-[20deg] invert dark:invert-0"  alt="" />
      </motion.div>
     
      <div
        className="
          absolute  bottom-2 right-0 sm:right-6 flex flex-col gap-4 p-4 rounded-xl shadow-lg text-sm
           w-full max-w-sm
          z-[100]
        "
      >
        <p className="mb-2 text-xs uppercase tracking-[0.2em] text-black/50 dark:text-white/50">Full-Stack Toolkit</p>
        <div className="flex flex-col">
          <span className="flex items-center justify-between border-b border-[#343434] py-2">
            <span className="flex items-center gap-2 text-sm font-light"><FaReact className="text-blue-500" /> React</span>
            <span className="text-xs text-black/50 dark:text-white/50">Frontend</span>
          </span>
          <span className="flex items-center justify-between border-b border-[#343434] py-2">
            <span className="flex items-center gap-2 text-sm font-light"><SiExpress /> Express.js</span>
            <span className="text-xs text-black/50 dark:text-white/50">Backend</span>
          </span>
          <span className="flex items-center justify-between py-2">
            <span className="flex items-center gap-2 text-sm font-light"><SiPostgresql className="text-sky-500" /> PostgreSQL</span>
            <span className="text-xs text-black/50 dark:text-white/50">Database</span>
          </span>
        </div>
      </div>
    </section>
);

};

function Navbar({ menuOpen, toggleMenu }) {
  const links = [
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <div className="fixed border border-white/15 bg-white dark:bg-black rounded-3xl top-0 left-0 z-[500] w-auto pointer-events-none hidden md:flex justify-start items-center">
        <a href="#home" className="pointer-events-auto" aria-label="Go to home">
          <h1 className="nametext p-6 bg-white dark:bg-black transition-colors duration-300 w-fit font-bold text-lg">
            Enis Zekiqi
          </h1>
        </a>

        <motion.nav
          aria-label="Main navigation"
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="navbarselection bg-white/50 dark:bg-black/20 hidden md:flex items-center font-medium gap-4 blu py-4 px-5 text-[#000] dark:text-white shadow-2xl"
        >
          {links.map(({ label, href }) => (
            <a key={href} href={href} className="cursor-pointer">
              <p className="text-md font-light hover:text-[#343434] transition-colors duration-300">
                {label}
              </p>
            </a>
          ))}
          <ThemeToggle />
        </motion.nav>
      </div>

      {/* The header remains fixed; only the menu panel opens. This avoids animating height from auto. */}
      <div className="flex md:hidden justify-between items-center p-6 fixed top-0 bg-white dark:bg-black transition-colors duration-300 left-0 w-full z-[1000]">
        <a href="#home" onClick={menuOpen ? toggleMenu : undefined} aria-label="Go to home">
          <h1 className="nametext transition-colors duration-300 w-fit font-bold text-lg">
            Enis Zekiqi
          </h1>
        </a>

        <button
          onClick={toggleMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="py-1 px-2.5 rounded-full text-black border font-semibold cursor-pointer pointer-events-auto bg-transparent border-black dark:border-white"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-0 top-0 z-[900] bg-white dark:bg-black border-b border-black/10 dark:border-white/15 px-6 pt-24 pb-8 shadow-xl"
          >
            <div className="flex flex-col gap-5">
              {links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  onClick={toggleMenu}
                  className="text-2xl font-medium text-black dark:text-white hover:opacity-60 transition-opacity"
                >
                  {label}
                </a>
              ))}
              <div className="pt-2 flex items-center gap-3 text-sm text-black/60 dark:text-white/60">
                <span className="border border-black/50 dark:border-white/50 rounded-full p-1.5">
                <ThemeToggle />
                </span>
                <span>Theme</span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

export default HeroSectionV3;
