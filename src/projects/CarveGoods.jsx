import carveGoodsHero from './assets/CarveGoods.png'
import carveSignUp from './assets/carveSignup.png'
import carveProducts from './assets/carveProducts.png'
import carveCart from './assets/carveCart.png'
import carveProfile from './assets/carveProfile.png'
import carveDashboard from './assets/carveDashboard.png'
import carveAdmin from './assets/carveAdmin.png'
const carveGoods = {
    title: "Carve Goods",
    eyebrow: "Full-stack e-commerce platform",
    description:
        "Carve Goods is a full-stack e-commerce app with email OTP login, product browsing, search and filters, favorites, a shopping cart, profile management, and an admin dashboard. It was my first full-stack project and helped me understand how a frontend, API, and database work together.",
    // Replace null with imported images as you add them.
    heroImage: carveGoodsHero,
    features: [
        {
            title: "Email OTP authentication",
            description: "Users sign in with their email and a one-time verification code. This introduced the complete authentication flow, including form validation, loading states, errors, and protected account areas.",
            image: carveSignUp,
            imageAlt: "Carve Goods email OTP login screen",
            imageLabel: "Add a screenshot of the email login or OTP verification screen",
        },
        {
            title: "Product browsing and discovery",
            description: "The storefront lets users browse products, search by name, filter by category and price range, and sort by product name or price.",
            image: carveProducts,
            imageAlt: "Carve Goods product listing page",
            imageLabel: "Add a screenshot of the product listing with search and filters visible",
        },
        {
            title: "URL-driven filtering",
            description: "Product filters are stored in the URL query string, so a filtered page can be shared with someone else and still be restored after a refresh.",
            image: carveProfile,
            imageAlt: "Carve Goods filtered product results",
            imageLabel: "Add a screenshot of filtered results and the corresponding URL parameters",
        },
        {
            title: "Favorites and shopping cart",
            description: "Users can save products to their favorites, add products to the cart, and move products between the favorites list and cart while keeping the experience easy to understand.",
            image: carveCart,
            imageAlt: "Carve Goods favorites and shopping cart interface",
            imageLabel: "Add a screenshot showing the favorites page, cart, or both states",
        },
        {
            title: "Profile and credential management",
            description: "The profile area gives users a place to review their account and update their credentials through validated forms connected to the backend API.",
            image: carveDashboard,
            imageAlt: "Carve Goods profile management page",
            imageLabel: "Add a screenshot of the profile or account settings page",
        },
        {
            title: "Admin product and member management",
            description: "Administrators can add, edit, and delete products, view registered members, and update account details from the admin experience.",
            image: carveAdmin,
            imageAlt: "Carve Goods admin dashboard",
            imageLabel: "Add a screenshot of the admin dashboard or product management screen",
        },
    ],
    learnings: [
        {
            title: "A full-stack feature crosses every layer",
            text: "A feature such as favorites or filtering is not only a frontend interaction. It needs a clear API contract, database behavior, loading states, validation, and a useful failure state in the interface.",
        },
        {
            title: "URL state improves discoverability",
            text: "Keeping product filters in the URL makes the storefront easier to share and makes navigation feel more predictable because the browser can preserve the current search state.",
        },
        {
            title: "Validation belongs on both sides",
            text: "React Hook Form and Zod make forms easier to manage in the client, but the server still needs to validate every request because frontend input cannot be trusted.",
        },
        {
            title: "Admin tools need the same care as the storefront",
            text: "Product and member management are operational parts of the product. They need clear permissions, safe destructive actions, useful feedback, and consistent data handling.",
        },
    ],
    stack: {
        Frontend: ["Next.js", "TypeScript", "Tailwind CSS"],
        "State and forms": ["TanStack Query", "Zustand", "React Hook Form", "Zod"],
        Backend: ["Node.js", "Express.js", "Drizzle ORM", "PostgreSQL"],
        Authentication: ["Email OTP", "Protected routes", "Credential management"],
    },
    links: {
        source: "https://github.com/EnisZekiqi/Carve-Goods",
        source2: "https://github.com/EnisZekiqi/Carve-Goods-Backend",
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

const CarveGoods = () => {
    return (
        <main className="mx-auto w-full max-w-6xl px-4 text-text">
            <header className="max-w-3xl pt-16">
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-primary">{carveGoods.eyebrow}</p>
                <h1 className="text-5xl font-light tracking-tight sm:text-7xl">{carveGoods.title}</h1>
                <p className="mt-6 text-base leading-8 text-text/70 sm:text-lg">{carveGoods.description}</p>
            </header>

            <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface">
                <ProjectImage src={carveGoods.heroImage} alt="Carve Goods storefront overview" label="Add the main Carve Goods storefront screenshot here" large />
                <figcaption className="border-t border-border px-5 py-3 text-xs text-muted">Carve Goods storefront overview</figcaption>
            </figure>

            <section className="mt-8 max-w-3xl">
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-primary">Context</p>
                <h2 className="text-3xl font-light tracking-tight sm:text-4xl">Learning the full product loop</h2>
                <p className="mt-5 leading-8 text-text/70">Carve Goods started as an experiment and became a practical introduction to full-stack product development. The project connects a storefront, authentication flow, API, database, and admin tools into one experience.</p>
            </section>

            <section className="mt-8">
                <div className="max-w-2xl">
                    <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-primary">Feature walkthrough</p>
                    <h2 className="text-3xl font-light tracking-tight sm:text-4xl">How the product works</h2>
                </div>

                <div className="mt-8 space-y-16">
                    {carveGoods.features.map((feature, index) => {
                        const reversed = index % 2 === 1;

                        return (
                            <article key={feature.title} className={`grid items-center gap-8 lg:grid-cols-2 ${reversed ? "lg:[&>*:first-child]:order-2" : ""}`}>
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
                <div className="mt-8 max-w-2xl">
                    <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-primary">Reflection</p>
                    <h2 className="text-3xl font-light tracking-tight sm:text-4xl">What I learned</h2>
                </div>
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                    {carveGoods.learnings.map((learning, index) => (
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
                    {Object.entries(carveGoods.stack).map(([category, technologies]) => (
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
                <a href={carveGoods.links.source} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85">Source code</a>
                <a href={carveGoods.links.source2} target="_blank" rel="noreferrer" className="rounded-full border border-border px-5 py-2.5 text-sm text-text transition-colors hover:bg-surface">Backend source</a>
            </footer>
        </main>
    );
};

export default CarveGoods;
