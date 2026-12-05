import { motion } from "framer-motion"
import { calm } from "./animation/Animation";
import { useState,useEffect } from "react";
import { CodeXml, DiagramFlowHorizontal, MessageCircleQuestionMark } from "lucide-react";
const HowHeWorks = () => {

    const solutions = [
        {
            id: 1,
            title: "Thoughtful planning",
            description: "A clear plan built around your goals.",
            icon: <DiagramFlowHorizontal size={28}/>,
            detailedText: "I learn about your project, audience, and priorities, then map out practical steps for turning your idea into a polished solution."
        },
        {
            id: 2,
            title: "Quality development",
            description: "Responsive, reliable work made with care.",
            icon: <CodeXml size={28}/>,
            detailedText: "I build accessible, maintainable interfaces and test the details across screen sizes to deliver a smooth user experience."
        },
        {
            id: 3,
            title: "Ongoing support",
            description: "Help to keep your project improving.",
            icon: <MessageCircleQuestionMark size={28}/>,
            detailedText: "After launch, I can help with updates, resolve issues, and refine the experience as your needs and feedback evolve."
        }
    ];


    const [reached,setReached]=useState(false)

    useEffect(() => {
    const updateReached = () => {
        setReached(window.innerWidth < 400);
    };

    updateReached();
    window.addEventListener("resize", updateReached);

    return () => {
        window.removeEventListener("resize", updateReached);
    };
}, []);
    console.log(reached)

    return ( 
        <motion.section
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{calm}}
        id="work"
        className="flex w-full flex-col items-center gap-10 px-6 py-24">
            <div className="space-y-2 text-start w-full">
                
                <div className="flex flex-col items-start gap-4 relative">
                  <motion.h1
                  initial={{ opacity: 0, filter: "blur(12px)" }}
                    whileInView={{ opacity: 1, filter: "blur(0px)" }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                  className="text-5xl lg:text-8xl font-medium text-start  text-text w-full max-w-xl tracking-tighter  text-balance">Less Noise </motion.h1>
                <motion.h1
                initial={{ opacity: 0, filter: "blur(12px)" }}
                whileInView={{ opacity: 1, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: "easeOut",delay:0.25 }}
                className="text-5xl lg:text-8xl mb-2 lg:mb-0 font-medium text-text text-center  tracking-tighter text-balance"> More Direction</motion.h1>
                <motion.div 
                initial={{opacity:0,width:0}}
                whileInView={{opacity:1,width:reached ? 320 : 720}}
                viewport={{ once: true, amount: 0.3 }}
                transition={{duration:1.5,ease:'easeIn',delay:0.25}}
                className="absolute bg-primary h-px  rounded bottom-0 lg:bottom-10 right-[0%]"></motion.div>
                </div>
                <motion.div
                initial={{ opacity: 0, filter: "blur(12px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut",delay:0.35 }}
                 className="w-full flex items-end justify-end">
                    <p className="w-full text-text/50 max-w-2xl text-end text-xs sm:text-sm font-light">The best work happens when strategy and execution work as one. We bring the right questions, a clear process, and thoughtful creative thinking to every engagement—so your next step feels intentional, not improvised.</p>
                </motion.div>
            </div>
            <div className="grid w-full  grid-cols-1 gap-0 md:grid-cols-3 md:gap-8">
                {solutions.map((item, index)=>(
                    <motion.article
                        key={item.id}
                        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        viewport={{ once: true, amount: 0.2 }}
                        whileHover={{ y: -4, transition: { duration: 0.2 } }}
                        transition={{ duration: 0.65, ease: "easeOut", delay: index * 0.15 }}
                        className="group relative flex min-h-56  flex-col justify-between border-b border-border/70 px-1 py-7 transition-colors duration-300 md:min-h-60 md:border-b-0 md:border-t"
                    >
                        <div className="absolute top-18 left-12 transition-all  duration-300 bg-transparent group-hover:bg-primary/20 group-hover:blur-2xl w-10 h-10"/>
                        <div className="flex items-start justify-between gap-4">
                            <span className="font-display text-sm tracking-[0.2em] text-muted/70">
                                0{item.id}
                            </span>
                            <span className="text-primary/80 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                                {item.icon}
                            </span>
                        </div>

                        <div className="mt-10 space-y-2">
                            <h2 className="text-xl font-medium tracking-tight text-text">{item.title}</h2>
                            <p className="max-w-xs text-sm leading-relaxed text-muted">{item.description}</p>
                        </div>

                        <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
                    </motion.article>
                ))}
            </div>
        </motion.section>
     );
}
 
export default HowHeWorks;
