import { motion,useReducedMotion,useMotionValueEvent } from "framer-motion";
import {useState} from "react";
import FaultyTerminal from '../Components/FaultyTerminal';
import Navbar from './Navbar';
import { ArrowRight } from "lucide-react";

const LandingPage = () => {
   
    return (
      <>
        <Navbar />
        <motion.section
        initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.25,type: "spring", stiffness: 380, damping: 32 }}
        className="relative isolate flex min-h-screen w-full flex-col items-start justify-center overflow-hidden px-6 py-32">
        <div className="absolute inset-0 z-0">
        <FaultyTerminal
            className="!absolute !inset-0 !h-full !w-full"
            tint="#5c6b7c"
            glyphs="blocks"
            scale={1.9}
            digitSize={1.99}
            timeScale={0.5}
            brightness={0.75}
            glow={0.7}
            persistence={0.4}
            mouseStrength={0.5}
            mouseGlow={0.5}
            curvature={0.07}
            vignette={0.62}
            clickEffect="none"
            scramble={0.5}
            scanlineIntensity={0.5}
            glitchAmount={0}
            flickerAmount={0.8}
            noiseAmp={0.95}
            chromaticAberration={0}
            mouseReact
            pageLoadAnimation
            pause={false}
            lightMode={false}
        />
        </div>

        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-background/20 via-transparent to-background/70" />

        <div className="relative z-10 flex flex-col lg:flex-row items-end justify-center w-full gap-5 lg:gap-10">
         
          <h1 className="hidden lg:block text-[140px] text-text transition-all duration-300 font-medium leading-36 tracking-tighter">
            <span className="block">Dev</span>
            <span className="ml-16 block">Story</span>
            <span className="ml-24 block">In Code</span>
          </h1>
          <h1 className="text-7xl block lg:hidden text-text transition-all duration-300 font-medium text-balance tracking-tighter">Dev Story In Code</h1>
          <div className="space-y-5 lg:space-y-2">
            <h4 className="text-sm text-text max-w-lg">A developer driven to push beyond limits and adapt to every environment.Check his full story to find out who he really is </h4>
            <a href="#work" className="rounded-full w-fit bg-text flex items-center gap-1.5 text-background text-sm font-medium px-4 cursor-pointer py-2.5 group hover:bg-text/80 transition-all duration-300">Learn more <ArrowRight className='-rotate-45 group-hover:rotate-0 transition-all duration-300' size={18}/></a>
          </div>
        </div>

        </motion.section>
      </>
     );
}
 
export default LandingPage;
