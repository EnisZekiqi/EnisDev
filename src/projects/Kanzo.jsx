import kanzoHeroImage from "./assets/kanzohero.png";
import kanzoDashboard from "./assets/kanzodashboard.png"
import kanzoTask from './assets/kanzoTask.png'
import kanzoVerify from './assets/kanzoVerify.png'
import kanzoNotification from './assets/kanzoNotification.png'
import kanzoStrike from './assets/kanzoStrike.png'

const kanzo = {
    title: "Kanzo",
    eyebrow: "Full-stack project management platform",
    description:
        "Kanzo is a multi-tenant project management platform built as a Jira alternative. Each company has its own workspace where owners, admins, and members can manage projects and tasks through role-specific dashboards",
    heroImage: kanzoHeroImage,
    features: [
        {
            title: "Workspaces and role-based dashboards",
            description:
                "Companies have isolated workspaces with different permissions for owners, admins, and members. Each role receives a dashboard focused on the actions they are allowed to perform.",
            image:kanzoDashboard,
            imageAlt: "Kanzo workspace and role-based dashboard",
            imageLabel: "Add a screenshot of the workspace or role-specific dashboard",
        },
        {
            title: "Projects, tasks, and memberships",
            description:
                "Members need to get the invitation link for a project that the Owner or Admin can give , then the member can work inside projects, assign tasks, and manage project membership while workspace-level permissions control what each person can access.Owner & Admin can create projects check the members edit the projects status and members work on those projects",
            image: kanzoTask,
            imageAlt: "Kanzo project and task management interface",
            imageLabel: "Add a screenshot of the project page, task board, or task details",
        },
        {
            title: "Real-time notifications",
            description:
                "User-specific notifications include unread tracking and persistent history. Socket.io delivers new events in real time so users can see changes without refreshing the page.Each authority have different types of notification , the Owner will be notified when a member changes the task status and member when he has joined into a project etc",
            image: kanzoNotification,
            imageAlt: "Kanzo real-time notifications panel",
            imageLabel: "Add a screenshot of the notifications panel and unread state",
        },
        {
            title: "Authentication and account security",
            description:
                "Kanzo uses email OTP verification, short-lived access tokens, and refresh-session handling to keep accounts secure while maintaining a smooth login experience.After verifying the email via the OTP verification the user can either create a company or join one , joining will require the invitation code from the owner which still needs to be accepted to join the company portal , also every url is protected with middleware",
            image: kanzoVerify,
            imageAlt: "Kanzo authentication flow",
            imageLabel: "Add a screenshot of the OTP verification or authentication flow",
        },
        {
            title: "Deadlines , strike system & Workers",
            description:
                "Everything in the server is automatically checked by workers , to clear the unnecessary data into the database the workers will clean tasks that are in the deleted project,projects that are on pending delete for 7 days , OTP code that were used and also members that miss task deadlines, the system records strikes and surfaces them in the member experience. This connects task activity with accountability inside the workspace.",
            image: kanzoStrike,
            imageAlt: "Kanzo member strike system interface",
            imageLabel: "Add a screenshot showing strikes in a member profile or task view",
        },
    ],
    learnings: [
        {
            title: "Authorization must be enforced on the server",
            text: "Hiding an action in the interface is not enough. Workspace membership, roles, and permissions need to be checked by the API for every protected operation.Every API has to be checked by the role , token and credentials before making the request and giving the response",
        },
        {
            title: "Real-time features require careful state design",
            text: "Notifications that used Socket.io made me think about how server events, unread counts, persistent history, and client state should stay synchronized.It showed me another way how user communicates with the server",
        },
        {
            title: "Shared validation reduces inconsistencies",
            text: "Using Zod with React Hook Form helped keep user-facing forms and backend input validation aligned.The most important think was that never trust what frontend was requesting and sending to the server , use Zod to prevent that ",
        },
        {
            title: "Authentication is more than a login screen",
            text: "OTP verification, short-lived access tokens, refresh sessions, and failure states all need to work together as one complete account flow.Every function does specific job ,rate limiting - middleware - verifying access of the user by the token etc",
        },
    ],
    stack: {
        Frontend: ["React", "TypeScript", "Vite", "TanStack Router", "Tailwind CSS"],
        "State and forms": ["TanStack Query", "Zustand", "React Hook Form", "Zod"],
        Backend: ["Node.js", "Express.js", "Drizzle ORM", "PostgreSQL"],
        "Authentication and real-time": ["Email OTP", "Refresh sessions", "Socket.io","Transactions","node-cron"],
    },
    links: {
        source: "https://github.com/username/portfolio",
        source2: "https://github.com/username/portfolio",
    },
};

const ProjectImage = ({ src, alt, label, large = false }) => {
    if (src) {
        return <img src={src} alt={alt} className="h-full w-full object-cover" />;
    }

    return (
        <div
            role="img"
            aria-label={label}
            className={`grid min-h-56 place-items-center border border-dashed border-border bg-surface/70 p-8 text-center text-sm text-muted ${large ? "min-h-[360px]" : ""}`}
        >
            <span>{label}</span>
        </div>
    );
};

const Kanzo = () => {
    return (
        <main className="mx-auto w-full max-w-6xl px-4  text-text">
            <header className="max-w-3xl pt-16">
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-primary">{kanzo.eyebrow}</p>
                <h1 className="text-5xl font-light tracking-tight sm:text-7xl">{kanzo.title}</h1>
                <p className="mt-6 text-base leading-8 text-text/70 sm:text-lg">{kanzo.description}</p>
            </header>

            <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface">
                <ProjectImage src={kanzo.heroImage} alt="Kanzo project management dashboard" label="Add the main Kanzo dashboard screenshot here" large />
                <figcaption className="border-t border-border px-5 py-3 text-xs text-muted">Kanzo dashboard overview</figcaption>
            </figure>

            <section className="mt-8 max-w-3xl">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-primary">Context</p>
                <h2 className="text-3xl font-light tracking-tight sm:text-4xl">Designed around team ownership</h2>
                <p className="mt-5 leading-8 text-text/70">The main challenge was designing a product where the same workspace could support different types of users without making the interface feel complicated. The structure of Kanzo is built around workspace boundaries, role-based access, and clear task ownership.Each role has it's bespoke dashboard , functions work </p>
            </section>

            <section className="mt-8">
                <div className="max-w-2xl">
                    <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-primary">Feature walkthrough</p>
                    <h2 className="text-3xl font-light tracking-tight sm:text-4xl">How the product works</h2>
                </div>

                <div className="mt-8 space-y-16">
                    {kanzo.features.map((feature, index) => {
                        const reversed = index % 2 === 1;

                        return (
                            <article key={feature.title} className={`grid items-center gap-8 lg:grid-cols-2  ${reversed ? "lg:[&>*:first-child]:order-2" : ""}`}>
                                <div className="mt-8">
                                    <p className="mb-3 text-sm font-medium text-primary">0{index + 1}</p>
                                    <h3 className="text-2xl font-light tracking-tight">{feature.title}</h3>
                                    <p className="mt-4 leading-7 text-text/70">{feature.description}</p>
                                </div>
                                <figure className="overflow-hidden rounded-2xl border border-border bg-surface">
                                    <ProjectImage src={feature.image} alt={feature.imageAlt} label={feature.imageLabel} />
                                    <figcaption className="border-t border-border px-4 py-3 text-xs text-muted">{feature.title}</figcaption>
                                </figure>
                            </article>
                        );
                    })}
                </div>
            </section>

            <section className="mt-8 border-t border-border">
                <div className="max-w-2xl mt-8">
                    <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-primary">Reflection</p>
                    <h2 className="text-3xl font-light tracking-tight sm:text-4xl">What I learned</h2>
                </div>
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                    {kanzo.learnings.map((learning, index) => (
                        <article key={learning.title} className="rounded-2xl border border-border bg-surface/60 p-6">
                            <p className="text-xs font-medium text-primary">0{index + 1}</p>
                            <h3 className="mt-4 text-lg font-medium">{learning.title}</h3>
                            <p className="mt-3 text-sm leading-7 text-text/70">{learning.text}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className="mt-8 border-t border-border pt-16">
                <p className="mb-3 mt-8 text-xs font-medium uppercase tracking-[0.2em] text-primary">Under the hood</p>
                <h2 className="text-3xl font-light tracking-tight sm:text-4xl">Technology used</h2>
                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    {Object.entries(kanzo.stack).map(([category, technologies]) => (
                        <div key={category}>
                            <h3 className="mb-3 text-sm font-medium text-text">{category}</h3>
                            <ul className="flex flex-wrap gap-2">
                                {technologies.map((technology) => (
                                    <li key={technology} className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs text-text/75">{technology}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <footer className="mt-8 flex flex-wrap gap-3 border-t border-border py-4">
                <a href={kanzo.links.source} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85">Source code</a>
                <a href={kanzo.links.source2} target="_blank" rel="noreferrer" className="rounded-full border border-border px-5 py-2.5 text-sm text-text transition-colors hover:bg-surface">Additional source</a>
            </footer>
        </main>
    );
};

export default Kanzo;
