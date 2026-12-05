import { ArrowLeft, ArrowRight, Book, Code2, Moon, Shell } from "lucide-react"
import { motion } from "framer-motion";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";
const Projects = () => {
    const projects = [
        {
            id: 1,
            title: "Kanzo",
            smallDescription: "A multi-tenant project management platform",
            icon:<svg viewBox="0 0 24 24" className=" fill-text" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>atlassian_jira</title> <rect width="24" height="24" fill="none"></rect> <path d="M11.53,2a4.37,4.37,0,0,0,4.35,4.35h1.78v1.7A4.35,4.35,0,0,0,22,12.4V2.84A.85.85,0,0,0,21.16,2H11.53M6.77,6.8a4.36,4.36,0,0,0,4.34,4.34h1.8v1.72a4.36,4.36,0,0,0,4.34,4.34V7.63a.84.84,0,0,0-.83-.83H6.77M2,11.6a4.34,4.34,0,0,0,4.35,4.34H8.13v1.72A4.36,4.36,0,0,0,12.47,22V12.43a.85.85,0,0,0-.84-.84H2Z"></path> </g></svg>,
            fullDescription: {
                description: "A multi-tenant project management platform, built as a Jira alternative. Companies get their own workspace where owners, admins, and members manage projects and tasks, each with a dashboard that matches their role.",
                techStack: ["React", "Typescript", "Vite","TanStack Router","TanStack Query","React-Hook Form","Zod","Tailwind CSS","Zustand","Socket.io","Node.js","Express.js","Drizzle ORM","Postgresql"],
                bulletPoints: [
                  "Workspaces and roles: role-based access (Owner, Admin, Member) with a separate dashboard for each role",
                "Projects and tasks: project memberships, task assignment, and workspace-level permissions",
                "Notifications: user-specific events with unread tracking and persistent history add delivered in real time via Socket.io if true",
                "Account security: email OTP verification, short-lived access tokens, and automatic refresh-session handling",
                "Validated forms: React Hook Form with Zod schemas shared in approach with the backend",
                "Project deletion flow: deleted projects stay pending for 7 days before permanent removal add with a restore option if true",
                "Strike system: members who miss task deadlines receive strikes [describe how strikes are shown in the UI]"
                ],
                links: {
                    demo: "",
                    article:'/projects/kanzo',
                    source: "https://github.com/EnisZekiqi/Kanzo",
                    source2: "https://github.com/EnisZekiqi/Kanzo-Backend",
                },
            },
        },
        {
            id: 2,
            title: "Carve Goods",
            smallDescription: "A full-stack e-commerce app",
            icon:<svg width="30" height="auto" viewBox="0 0 50 39" fill="none" xmlns="http://www.w3.org/2000/svg" className="fill-text">
                <path d="M16.4992 2H37.5808L22.0816 24.9729H1L16.4992 2Z" />
                <path d="M17.4224 27.102L11.4192 36H33.5008L49 13.0272H32.7024L23.2064 27.102H17.4224Z" />
              </svg>,
            fullDescription: {
                description: "A full-stack e-commerce app with email OTP login, product browsing with search and filters, favorites, a shopping cart, and an admin dashboard. It was my first full-stack project, started as an experiment and built to learn how a frontend, API, and database work together",
                techStack: ["Next.js", "TypeScript", "TanStack Query","TailwindCSS","Zustand","Zod","React-Hook-Form","Node.js","Express.js","Drizzle ORM","Postgresql"],
                bulletPoints: [
                    "Email login with a one-time code (OTP) as a second step [state if the OTP is sent by real email or simulated",
                    "Product listing with search, category filter, min/max price, and sorting by name (A-Z) or price",
                    "All filters live in the URL query, so filtered pages can be shared and survive a refresh",
                    "Add products to favorites and to the cart, and move items between the two",
                    "Profile and credential management",
                    "Admin can Add,Edit & Delete Products",
                    "Admin can View registered Members",
                    "Admin can update the account details"
                ],
                links: {
                    demo: "",
                     article:'/projects/carve-goods',
                    source: "https://github.com/EnisZekiqi/Carve-Goods",
                    source2: "https://github.com/EnisZekiqi/Carve-Goods-Backend"
                },
            },
        },
        {
            id: 3,
            title: "Nur",
            smallDescription: "A modern Islamic experience built to strengthen faith",
            icon: <Moon/>,
            fullDescription: {
                description: "A modern Islamic experience built to strengthen faith, knowledge, and daily worship. Nur brings the essentials of Muslim life into one calm, focused space",
                techStack: ["React", "TypeScript", "Tailwind CSS","REST API","Zustand","i18n","TanStack Query"],
                bulletPoints: [
                    "Current Kosovo time with upcoming prayer ",
                    "View all 5 prayer times each day",
                    "Digital Tasbih with in build logic to reset after 33x times",,
                    "Duas for multiple occasions , user can search and ask for random duas , every day new duas shows automatically",
                    "99 Names of Allah with in build translation",
                    "Daily Quran , user can search each surah and number with in build translation",
                    "Translation for 3 languages : English , Deutch & English"
                ],
                links: {
                    demo: "https://nur.enis-zekiqi.workers.dev/",
                    source: "https://github.com/EnisZekiqi/Nur",
                },
            },
        },
        {
            id: 5,
            title: "Reactify ",
            smallDescription: "Multiple animated react component",
            icon: <svg className="text-text" width="22px" height="20px" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="nonzero" clip-rule="nonzero" d="M4.84989 2.37195C4.59895 2.51683 4.33488 2.91636 4.30424 3.78785C4.28968 4.20181 3.9423 4.52559 3.52835 4.51103C3.11439 4.49647 2.79061 4.1491 2.80516 3.73514C2.84273 2.66673 3.1806 1.60366 4.09989 1.07291C5.02179 0.540653 6.11484 0.782356 7.06128 1.28727C7.42674 1.48224 7.56495 1.93656 7.36998 2.30201C7.17501 2.66747 6.72069 2.80568 6.35524 2.61072C5.5818 2.1981 5.10158 2.22663 4.84989 2.37195ZM8.87139 3.67284C9.19036 3.40858 9.66315 3.45293 9.92741 3.7719C10.4818 4.44103 11.0136 5.20405 11.4963 6.04018C12.5366 7.84191 13.178 9.68785 13.3509 11.2362C13.4372 12.0091 13.4108 12.7446 13.2303 13.3754C13.0484 14.011 12.6941 14.5863 12.0999 14.9293C11.381 15.3444 10.5509 15.2855 9.79114 15.0089C9.02868 14.7313 8.24395 14.2056 7.49586 13.5228C7.18993 13.2435 7.16831 12.7691 7.44756 12.4632C7.72681 12.1573 8.20119 12.1356 8.50712 12.4149C9.16624 13.0165 9.78567 13.4105 10.3043 13.5994C10.8257 13.7892 11.1537 13.7436 11.3499 13.6303C11.5143 13.5354 11.6797 13.342 11.7882 12.9627C11.8981 12.5787 11.9328 12.0529 11.8602 11.4026C11.7152 10.1045 11.1591 8.45607 10.1973 6.79018C9.75492 6.02396 9.27081 5.33055 8.77232 4.72886C8.50807 4.40989 8.55242 3.93709 8.87139 3.67284Z" fill="#00d8ff"></path> <path fill-rule="nonzero" clip-rule="nonzero" d="M14.5 8.20557C14.5 7.91581 14.286 7.48735 13.5466 7.02507C13.1954 6.80549 13.0887 6.34276 13.3083 5.99154C13.5279 5.64032 13.9906 5.53361 14.3418 5.75319C15.2483 6.31993 16 7.14407 16 8.20557C16 9.27009 15.2442 10.0958 14.3337 10.663C13.9821 10.882 13.5195 10.7746 13.3005 10.423C13.0815 10.0714 13.189 9.60887 13.5405 9.38985C14.2846 8.92635 14.5 8.4962 14.5 8.20557ZM11.3626 11.0378C11.432 11.4462 11.1572 11.8335 10.7488 11.9029C9.89219 12.0484 8.96547 12.1274 8 12.1274C5.91954 12.1274 4.00018 11.76 2.57286 11.1355C1.86032 10.8238 1.23659 10.4332 0.780529 9.9615C0.320977 9.48616 0 8.89166 0 8.20557C0 7.37549 0.466082 6.68599 1.08548 6.16636C1.70712 5.64485 2.55471 5.22808 3.52013 4.92164C3.91494 4.79633 4.33657 5.01479 4.46189 5.40959C4.5872 5.80439 4.36874 6.22603 3.97394 6.35135C3.12334 6.62134 2.4724 6.96078 2.04954 7.31553C1.62442 7.67217 1.5 7.97899 1.5 8.20557C1.5 8.39536 1.58476 8.6353 1.85895 8.91891C2.13663 9.20613 2.57464 9.49905 3.17409 9.76131C4.37076 10.2848 6.07639 10.6274 8 10.6274C8.88475 10.6274 9.72732 10.5549 10.4976 10.424C10.906 10.3547 11.2933 10.6295 11.3626 11.0378Z" fill="#00d8ff"></path> <path fill-rule="nonzero" clip-rule="nonzero" d="M4.87192 13.6303C5.12286 13.7752 5.6009 13.8041 6.37095 13.3949C6.73673 13.2005 7.19082 13.3395 7.38519 13.7052C7.57957 14.071 7.44062 14.5251 7.07484 14.7195C6.13079 15.2211 5.04121 15.4601 4.12192 14.9293C3.20003 14.3971 2.86282 13.3296 2.82687 12.2575C2.81299 11.8435 3.13733 11.4967 3.55131 11.4828C3.96529 11.4689 4.31215 11.7932 4.32603 12.2072C4.35541 13.0834 4.62023 13.485 4.87192 13.6303ZM3.98778 9.49712C3.59944 9.35301 3.40145 8.92138 3.54556 8.53304C3.84786 7.71839 4.24274 6.8763 4.72548 6.04018C5.76571 4.23845 7.04361 2.75996 8.29806 1.83609C8.92431 1.37487 9.57441 1.02999 10.211 0.870901C10.8524 0.71059 11.5278 0.729863 12.1219 1.07291C12.8408 1.48795 13.2049 2.23634 13.3452 3.03257C13.486 3.83168 13.4232 4.77409 13.2058 5.7634C13.1169 6.16796 12.7169 6.42388 12.3124 6.33501C11.9078 6.24613 11.6519 5.84612 11.7408 5.44155C11.9322 4.56992 11.9637 3.83647 11.868 3.29288C11.7717 2.7464 11.5681 2.48524 11.3719 2.37195C11.2076 2.27705 10.9574 2.23049 10.5747 2.32614C10.1871 2.42301 9.71442 2.65588 9.18757 3.04388C8.13584 3.81846 6.98632 5.12428 6.02452 6.79018C5.58214 7.55639 5.22369 8.32235 4.95185 9.0549C4.80774 9.44323 4.37611 9.64122 3.98778 9.49712Z" fill="#00d8ff"></path> <path d="M9.45925 8.06618C9.45925 8.81694 8.85063 9.42556 8.09987 9.42556C7.34911 9.42556 6.7405 8.81694 6.7405 8.06618C6.7405 7.31542 7.34911 6.70681 8.09987 6.70681C8.85063 6.70681 9.45925 7.31542 9.45925 8.06618Z" fill="#00d8ff"></path> </g></svg>,
            fullDescription: {
                description: "Reactify is simple but offers a lot of categories of professional animated components like text,animation,cards and others.Those shows character and a lot of meaning of me when i started programming",
                techStack: ["React","JavaScript","Framer Motion", "Context API", "Tailwind CSS"],
                bulletPoints: [
                    "Browse components categories and animations",
                    "Each component has its preview and code in JavaScript & Typescript",
                    "Some component came from my ideas and some came as inspiration of other animation components i saw",
                    "Each component i have build on my own , no copy paste from other react components "
                ],
                links: {
                    demo: "https://reactify-c4a.pages.dev/",
                    source: "https://github.com/EnisZekiqi/Reactify",
                },
            },
        },
    ];
    const ease = [0.22, 1, 0.36, 1];
    const iconBlock = [
  "absolute left-0 top-0 grid h-full w-full place-items-center bg-background",
  "transition-[width,height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
  "group-hover:h-1/2 group-hover:w-1/2",
  "group-focus-visible:h-1/2 group-focus-visible:w-1/2",
  "[@media(hover:none)]:h-1/2 [@media(hover:none)]:w-1/2",
].join(" ");

const [selectedProject,setSelectedProject]=useState(null)

    return ( 
       <section
      id="projects"
      className="mx-auto flex w-full flex-col gap-12 px-6 py-24 lg:flex-row lg:items-center lg:justify-between lg:gap-16"
    >
     {selectedProject ? '' : 
      <motion.div
        className="max-w-md space-y-4"
        initial={{ opacity: 0, filter: "blur(12px)" }}
         whileInView={{ opacity: 1, filter: "blur(0px)" }}
         viewport={{ once: true, amount: 0.3 }}
         transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="text-balance text-4xl font-light leading-[1.1] tracking-tight text-text lg:text-5xl">
          A few projects I&apos;ve worked on, and how I built them
        </h2>
        <p className="text-balance text-sm leading-relaxed text-muted">
          Some personal project I&apos;ve built so far. Building continuously doesn&apos;t mean lower quality;
          it means discipline and momentum.
        </p>
      </motion.div>
     }

      {selectedProject ? 
      <motion.section
        initial={{ opacity: 0, filter: "blur(10px)", y: 8 }}
        whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease }}
        className="w-full rounded-2xl border border-border bg-surface/60 p-5 shadow-sm sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex items-center gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border border-border bg-background text-primary [&>svg]:h-8 [&>svg]:w-8">
              {selectedProject.icon}
            </span>
            <div>
              <p className="mb-1 text-xs font-medium uppercase tracking-[0.2em] text-muted">Project overview</p>
              <h1 className="text-3xl font-light tracking-tight text-text sm:text-4xl">{selectedProject.title}</h1>
            </div>
          </div>
          <button
            onClick={() => setSelectedProject(null)}
            className="inline-flex items-center cursor-pointer gap-2 rounded-full border border-border px-4 py-2 text-sm text-text transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ArrowLeft size={16} /> Go back
          </button>
        </div>

        <p className="mt-6 max-w-3xl text-sm leading-7 text-text/75 sm:text-base">
          {selectedProject.fullDescription.description}
        </p>

        <div className="mt-7">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted">Built with</h2>
          <div className="flex flex-wrap gap-2">
            {selectedProject.fullDescription.techStack.map((stack) => (
              <span key={stack} className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-text/80">
                {stack}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-muted">Highlights</h2>
          <ul className="grid gap-3 sm:grid-cols-4">
            {selectedProject.fullDescription.bulletPoints.map((bullet, index) => (
              <li key={bullet} className="flex gap-3 rounded-xl border border-border/70 bg-background/70 p-4 text-sm leading-relaxed text-text/75">
                <span className="mt-0.5 text-xs font-medium text-primary">0{index + 1}</span>
                {bullet}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-border pt-6">
          {selectedProject.fullDescription.links.demo ? (
            <a href={selectedProject.fullDescription.links.demo} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85">
              View live demo <ArrowRight size={15} className="ml-1 inline" />
            </a>
          ) : (
            <span className="rounded-full border border-border px-4 py-2.5 text-sm text-muted">Live demo coming soon</span>
          )}
          {selectedProject.fullDescription.links.article && (
            <a href={selectedProject.fullDescription.links.article} className="rounded-full border border-border px-4 py-2.5 text-sm text-text transition-colors flex items-center gap-2 hover:bg-background">
              <Book size={18}/>
              Read project article
            </a>
          )}
          {selectedProject.fullDescription.links.source && (
            <a href={selectedProject.fullDescription.links.source} target="_blank" rel="noreferrer" className="rounded-full border border-border px-4 py-2.5 text-sm text-text transition-colors flex items-center gap-1.5 hover:bg-background">
             <Code2 size={18}/>
              Source code
            </a>
          )}
          {selectedProject.fullDescription.links.source2 && (
            <a href={selectedProject.fullDescription.links.source2} target="_blank" rel="noreferrer" className="rounded-full border border-border flex items-center gap-2 px-4 py-2.5 text-sm text-text transition-colors hover:bg-background">
              <FaGithub size={18}/>
              Additional source code
            </a>
          )}
        </div>
      </motion.section>
       : 
      <ul className="grid w-full max-w-[450px] grid-cols-2 gap-3 sm:grid-cols-2 lg:shrink-0">
        {projects.map((item, i) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
            whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease, delay: (i % 3) * 0.08 + Math.floor(i / 3) * 0.1 }}
          >
            {/* the whole tile is ONE link: one tab stop, and a tap opens the project */}
            <a
              href={item.href ?? `#${item.id}`}
              aria-label={`${item.title}: view project`}
              className="group relative rounded-lg block aspect-square overflow-hidden border border-border bg-surface outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div className={iconBlock}>
                <span aria-hidden="true" className="pointer-events-none absolute left-1/4 top-1/4 h-1/3 w-1/3 rounded-full bg-primary/30 blur-2xl transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0" />
                <span aria-hidden="true" className="pointer-events-none absolute bottom-1/4 right-1/4 h-1/3 w-1/3 rounded-full bg-text/15 blur-2xl transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0" />
                <span className="relative z-10 flex h-12 w-12 text-primary sm:h-14 sm:w-14 [&>svg]:h-full [&>svg]:w-full">
                  {item.icon}
                </span>
              </div>

              <div className="grid h-full grid-cols-2 grid-rows-2">
                <span onClick={()=>setSelectedProject(item)} className="col-start-2 row-start-1 flex items-center justify-between bg-text px-2 text-[10px] sm:text-xs font-medium text-background">
                  Learn more
                  <ArrowRight
                    size={16}
                    className="rotate-45 hidden md:block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-0 group-focus-visible:rotate-0 [@media(hover:none)]:rotate-0"
                  />
                </span>

                <div className="col-span-2 row-start-2 flex flex-col justify-end gap-1 p-3">
                  <h3 className="text-base font-medium leading-tight text-text">{item.title}</h3>
                  <p className="line-clamp-2 text-xs leading-snug text-muted">{item.smallDescription}</p>
                </div>
              </div>
            </a>
          </motion.li>
        ))}
      </ul>
      }
    </section>
     );
}
 
export default Projects;