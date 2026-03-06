import type { Metadata } from "next";
import Link from "next/link";
import CaseStudyLayout, {
    type CaseStudyMeta,
    type CaseStudySection,
} from "@/components/ui/CaseStudyLayout";

/* ─── Case study database ─────────────────────────────────────── */
const STUDIES: Record<
    string,
    { meta: CaseStudyMeta; sections: CaseStudySection[] }
> = {
    "obsidian": {
        meta: {
            title: "Obsidian",
            category: "Financial Data Analysis",
            year: "2024",
            role: "Developer / System Designer",
            timeline: "2024",
            image: "/obs1.png",
            intro:
                "Financial markets produce large volumes of data that are difficult to interpret quickly. Traders and analysts need tools that can highlight trends and patterns within price movements. Obsidian is a system designed to analyze historical stock data, detect patterns, and provide insights into market behavior using structured data processing and analytical modeling.",
            tags: ["Next.js", "TypeScript", "Data Analysis", "Visualization"],
        },
        sections: [
            {
                id: "challenge",
                label: "The Challenge",
                heading: "Making sense of market noise.",
                body: [
                    "Financial markets produce large volumes of data that are difficult to interpret quickly. The core problem was taking historical price data and extracting meaningful insights from historical trends.",
                    "Traders and analysts needed a tool capable of processing stock price datasets and applying analytical techniques to identify trends, filtering meaningful signals from the noise.",
                ],
                pullQuote:
                    "Identifying meaningful signals in noisy data is the core of financial analysis.",
            },
            {
                id: "thinking",
                label: "The Thinking",
                heading: "Structured data processing.",
                body: [
                    "The approach was to build a structured pipeline: collecting historical price data, processing and structuring it, running analytical computations, and finally generating trend insights.",
                    "Visualizing results for easier interpretation was key, allowing complex algorithmic techniques to be easily understood by the end user.",
                ],
            },
            {
                id: "architecture",
                label: "Architecture",
                heading: "Data, Processing, Analysis, Output.",
                body: [
                    "The system architecture is divided into clear layers. The Data Input layer handles stock market datasets. The Processing Layer handles data cleaning and trend calculation.",
                    "The Analysis Layer handles pattern recognition and statistical evaluation, while the Output Layer handles generating graphs and actionable insights.",
                ],
                pullQuote: "A modular platform built to interpret financial data patterns.",
            },
            {
                id: "execution",
                label: "Execution",
                heading: "Trend detection and visualization.",
                body: [
                    "We focused on building robust trend detection that analyzes historical price movement to identify upward and downward patterns.",
                    "We built clear visual graphs and charts to display these stock trends, making insight generation intuitive. Challenges included handling large datasets and designing clear visualizations.",
                ],
            },
            {
                id: "outcome",
                label: "Outcome",
                heading: "Extracting insights from price behavior.",
                body: [
                    "The system demonstrates how financial data can be processed and analyzed to reveal patterns in stock price behavior.",
                    "Future improvements could include real-time market data integration, machine learning based prediction models, and fully interactive dashboards.",
                ],
                pullQuote: "Revealing patterns that drive financial decisions.",
            },
        ],
    },

    "lexis-ai": {
        meta: {
            title: "Lexis AI",
            category: "AI Projects",
            year: "2024",
            role: "AI Engineer & Product Designer",
            timeline: "Q2 2024 – Q4 2024",
            image: "/project-lexis.jpg",
            intro:
                "Writers don't need more autocomplete. They need a collaborator that understands their voice, remembers their context, and gets out of the way when the words are flowing. Lexis AI is that collaborator — an LLM-powered writing assistant built around the principle that good AI feels invisible.",
            tags: ["LLM APIs", "RAG", "Python", "Vercel Edge", "Embeddings", "TypeScript"],
        },
        sections: [
            {
                id: "challenge",
                label: "The Challenge",
                heading: "Generic AI for an intensely personal act.",
                body: [
                    "Every major AI writing tool in 2024 had the same problem: they were trained on everyone's writing, which meant they wrote like no one in particular. Ask them to continue a sentence in your voice, and they'd give you something plausible but generic — technically correct, creatively flat.",
                    "Professional writers had real needs: maintain a consistent voice across long documents, pick up a thread after days away, avoid rehashing ground already covered. The tools on the market treated every session as a blank slate.",
                ],
                pullQuote: "Autocomplete is not collaboration. Context is.",
            },
            {
                id: "thinking",
                label: "The Thinking",
                heading: "Memory as the core product primitive.",
                body: [
                    "The product insight was simple: the most valuable thing an AI writing assistant can have is memory of your work. Not just the current document — your entire body of writing, your recurring themes, your vocabulary patterns, your structural tendencies.",
                    "I designed Lexis around a personal knowledge graph built from the user's own work. Every document they import becomes training signal for their personalized embedding space. When they write, the retrieval layer pulls the most relevant prior passages and injects them as context.",
                    "The UX decision that unlocked everything: context pills. Instead of hiding the RAG retrieval, we surfaced it — letting writers pin or unpin the sources influencing each suggestion. Writers felt in control. Trust went up. Usage went up.",
                ],
            },
            {
                id: "architecture",
                label: "Architecture",
                heading: "RAG on the edge, embeddings at rest.",
                body: [
                    "Documents are chunked and embedded using a fine-tuned sentence transformer, stored in a vector database partitioned by user ID. All embedding work happens asynchronously at import time — by the time a writer opens the editor, their corpus is already indexed.",
                    "At inference time, the current cursor context triggers a retrieval call that returns the top-k semantically similar passages from the user's corpus. These are packed into the system prompt alongside the user's established style profile — tone, sentence length distribution, vocabulary frequency — derived from their writing statistics.",
                    "The entire inference path runs on Vercel Edge Functions. Cold start under 80ms, time-to-first-token under 500ms globally. Streaming responses render character by character using the Web Streams API, giving writers immediate visual feedback.",
                ],
                pullQuote: "Sub-500ms time-to-first-token, globally, from the edge.",
            },
            {
                id: "execution",
                label: "Execution",
                heading: "Tested with real writers, iterated in weeks.",
                body: [
                    "Beta ran with 40 professional writers across journalism, fiction, and marketing. The first version frustrated them — suggestions appeared too eagerly, interrupting flow. We added a 600ms typing pause before triggering completions. Satisfaction scores doubled.",
                    "The context pills feature came directly from a beta tester who said: 'I don't trust it unless I can see what it's reading.' That observation reshaped the entire transparency model of the product.",
                    "We shipped a writing statistics dashboard in the final sprint, showing users their vocabulary breadth, average sentence length over time, and most-used structural patterns. Writers loved it. It turned Lexis from a tool into a mirror.",
                ],
            },
            {
                id: "outcome",
                label: "Outcome",
                heading: "40% faster drafts. 3× longer sessions.",
                body: [
                    "Beta writers reported completing first drafts 40% faster on average. Average session length increased from 22 minutes to over an hour. Writers weren't just using Lexis to write faster — they were staying in the creative state longer.",
                    "The context pills feature had a 91% retention rate among writers who used it once. It became the most-cited reason writers chose Lexis over competitors in survey responses.",
                    "Lexis launched to a 4,000-person waitlist. It converted at 34%, which for a subscription writing tool was considered exceptional by category benchmarks.",
                ],
                pullQuote: "The best tool disappears. Writers reported forgetting they were using AI.",
            },
        ],
    },

    "pulse-analytics": {
        meta: {
            title: "Pulse Analytics",
            category: "Web Apps",
            year: "2024",
            role: "Full-Stack Engineer",
            timeline: "Q3 2024 – Q4 2024",
            image: "/project-pulse.jpg",
            intro:
                "Marketing campaigns live and die in real time, but the tools that measure them don't. Pulse Analytics bridges that gap — a streaming analytics platform that turns millions of raw events per second into actionable intelligence, live.",
            tags: ["React", "Kafka", "SSE", "Recharts", "Node.js", "ClickHouse"],
        },
        sections: [
            {
                id: "challenge",
                label: "The Challenge",
                heading: "Four-hour lag in a four-minute attention economy.",
                body: [
                    "The marketing team was running high-spend campaigns across five channels simultaneously. Their analytics tool ran batch aggregation jobs every four hours. In a world where a single viral moment can exhaust a budget in minutes, four-hour lag isn't a minor inconvenience — it's a strategic liability.",
                    "They'd been burned twice: once by a campaign that overspent its budget before anyone noticed, once by an audience segment that stopped converting and they didn't find out until the daily report.",
                ],
                pullQuote: "A campaign can live and die in the time it takes a batch job to run.",
            },
            {
                id: "thinking",
                label: "The Thinking",
                heading: "Event-first, aggregation-second.",
                body: [
                    "Most analytics tools are built around queries: you define what you want to know, and the system goes and computes it. The problem with that model is that it's inherently backward-looking. The right model for real-time analytics is events-first: you stream every event as it happens, and you maintain running aggregates continuously.",
                    "I chose Kafka as the event backbone not because it's fashionable, but because its consumer group model maps perfectly to the multi-team, multi-campaign structure of the client's marketing org. Each team gets their own consumer group and their own filtered view of the stream.",
                ],
            },
            {
                id: "architecture",
                label: "Architecture",
                heading: "Kafka → ClickHouse → SSE → React.",
                body: [
                    "The pipeline: ad platforms push events to Kafka topics via webhook receivers. A Kafka Streams processing layer normalizes, deduplicates, and enriches events with campaign metadata before writing to ClickHouse materialized views.",
                    "The API layer exposes Server-Sent Events endpoints — one per dashboard view — that tail the ClickHouse views at 1-second intervals and push aggregated deltas to subscribed clients. SSE was chosen over WebSockets deliberately: it's unidirectional, simpler to proxy, and naturally load-balances across CDN edge nodes.",
                    "The Recharts frontend maintains a rolling 30-minute in-memory buffer per metric. New data points are interpolated with easing before being rendered, preventing the jarring jumps that make real-time dashboards exhausting to watch.",
                ],
                pullQuote: "Streaming analytics that feel calm, not chaotic.",
            },
            {
                id: "execution",
                label: "Execution",
                heading: "Eight weeks from kickoff to production.",
                body: [
                    "The tightest constraint was the client's campaign calendar — they had a major product launch in week 9 and wanted to use Pulse for it. That deadline was non-negotiable, which meant ruthless prioritization: conversions, spend, and reach first. Everything else later.",
                    "The ClickHouse schema design took longer than expected. Designing for both point-in-time queries and sliding-window aggregations in the same table structure required two rounds of benchmarking and one significant schema migration mid-project.",
                    "We ran a 72-hour load test before the launch campaign, simulating 10× expected peak traffic. The system held at 94% performance. The one bottleneck we found — a GC pause in the Kafka consumer — was patched the morning before go-live.",
                ],
            },
            {
                id: "outcome",
                label: "Outcome",
                heading: "Latency: 4 hours → 3 seconds.",
                body: [
                    "Analytics latency dropped from 4 hours to under 3 seconds at p95. The campaign team increased their iteration velocity by 5× — making mid-campaign pivots that they simply couldn't have made before.",
                    "In the first major campaign run on Pulse, they identified and paused an underperforming ad set 40 minutes into the campaign. Previously, they would have let it run for four hours before noticing. The saved spend paid for the platform build in a single campaign cycle.",
                    "The client attributed a direct 22% revenue uplift from that campaign to the real-time optimization capabilities Pulse enabled.",
                ],
                pullQuote: "The saved spend on day one paid for the entire platform build.",
            },
        ],
    },

    "i-finance": {
        meta: {
            title: "I Finance",
            category: "Fintech App",
            year: "2024",
            role: "Lead Designer, Integrator, Fullstack Dev",
            timeline: "2024",
            image: "/ft1.jpg",
            intro:
                "Tracking personal finances shouldn't require complex spreadsheets or disjointed apps. I Finance is a comprehensive savings and expenditure application designed to give users clarity over their financial habits. I designed the system, integrated services, and built the fullstack platform.",
            tags: ["Fintech", "UI/UX", "Fullstack", "Integration", "Data Visualization"],
        },
        sections: [
            {
                id: "challenge",
                label: "The Challenge",
                heading: "Fragmented financial tracking.",
                body: [
                    "Many people struggle to understand where their money goes. Without structured tracking, managing personal finances is difficult and stressful. Existing platforms are often overly complex or simply don't provide the insights needed to adjust spending behaviors.",
                    "The goal was to build a simple, intuitive, and cohesive system that helps users track, analyze, and optimize their daily expenses and savings goals.",
                ],
                pullQuote: "Financial management shouldn't require an accounting degree.",
            },
            {
                id: "thinking",
                label: "The Thinking",
                heading: "Intuitive expense entry flows.",
                body: [
                    "The application needed to accurately record financial transactions and automatically organize them into meaningful categories.",
                    "By categorizing spending, we could analyze patterns and generate financial summaries that actually provide actionable insights to the user rather than just a list of numbers.",
                ],
            },
            {
                id: "architecture",
                label: "Architecture",
                heading: "A robust fullstack platform.",
                body: [
                    "The system architecture incorporates an input layer for user expense entries, a robust processing layer for data storage and automated categorization.",
                    "The analysis layer handles spending calculations and category breakdowns, feeding into a comprehensive output layer with interactive dashboards and financial summaries.",
                ],
                pullQuote: "Providing real insights through clean data analysis.",
            },
            {
                id: "execution",
                label: "Execution",
                heading: "Designing for financial clarity.",
                body: [
                    "As the lead designer and developer, I focused heavily on designing an intuitive expense entry flow. Handling financial data accurately while making the UI engaging was the primary challenge.",
                    "We built sophisticated dataviz tools within the app so users can visually monitor spending patterns and adjust their budgeting on the fly.",
                ],
            },
            {
                id: "outcome",
                label: "Outcome",
                heading: "Structured financial habits.",
                body: [
                    "I Finance successfully enables users to track and analyze personal spending in a structured way, helping them understand financial habits and make better decisions.",
                    "Future potential upgrades span automated bank API integrations, collaborative budget planning, and a dedicated mobile-native experience.",
                ],
                pullQuote: "Empowering users to understand and control their finances.",
            },
        ],
    },

    "arc-design-system": {
        meta: {
            title: "Arc Design System",
            category: "Systems",
            year: "2023",
            role: "Design Systems Engineer",
            timeline: "Q1 2023 – Q3 2023",
            image: "/project-arc.jpg",
            intro:
                "Three product teams, three component forks, three sources of truth. Arc brought them together — a production-grade design system that made consistency the path of least resistance for every team that touched the product.",
            tags: ["Design Tokens", "Storybook", "React", "Figma", "TypeScript", "CI/CD"],
        },
        sections: [
            {
                id: "challenge",
                label: "The Challenge",
                heading: "Three forks. One product. Zero cohesion.",
                body: [
                    "Audit results: 34 different button implementations across three codebases. 12 distinct blue values used across the product. Typography scales that didn't agree within the same modal. The product was, visually and technically, three separate products pretending to be one.",
                    "Every team had good reasons for their choices. They'd been moving fast, each solving their own problems. But the cumulative effect was a user experience that felt incoherent — because it was. And the maintenance cost was becoming existential: changing a single color meant updating it in 47 places.",
                ],
                pullQuote: "The most expensive design decision is the one you make 34 times.",
            },
            {
                id: "thinking",
                label: "The Thinking",
                heading: "Make the right thing the easy thing.",
                body: [
                    "A design system fails when adoption is a burden. The teams using it are busy, deadline-driven, and have no particular loyalty to consistency for its own sake. The system has to earn adoption by being genuinely easier to use than the alternative.",
                    "That meant three things: zero barrier to getting started (install one package, get everything), zero ambiguity (one component per use case, named by what it does), and zero trust debt (every component visually tested against every breakpoint before it ships).",
                    "The Figma-to-code pipeline was the critical design decision. Tokens defined in Figma variables were synced to code via a Style Dictionary transform — ensuring that 'Primary 500' in Figma was exactly the same value as `--color-primary-500` in CSS. The source of truth lived in one place.",
                ],
            },
            {
                id: "architecture",
                label: "Architecture",
                heading: "Tokens → Primitives → Components → Patterns.",
                body: [
                    "The system is organized in four layers. Token layer: raw values (colors, spacing, radii, type scales) defined as CSS custom properties, generated from Figma variables via Style Dictionary. Primitive layer: unstyled, accessible base components (Button, Input, Dialog) that consume tokens. Component layer: opinionated, styled implementations with preset variants. Pattern layer: composed multi-component layouts for common product UI.",
                    "Each layer is independently versioned, so teams can adopt tokens without adopting components, or use primitives to build custom components that still inherit the token system.",
                    "Storybook is the interface for the system. Every component story includes: all variants, all states, keyboard navigation testing, WCAG AA contrast checks, and Chromatic visual snapshots for regression detection.",
                ],
                pullQuote: "One package. Every team. No exceptions.",
            },
            {
                id: "execution",
                label: "Execution",
                heading: "Built with three teams, not for three teams.",
                body: [
                    "The biggest risk was building the wrong system. I refused to work in isolation. The first sprint produced only the token architecture — no components. Three teams spent two weeks stress-testing the token structure against their real components. Their feedback reshaped the naming conventions entirely.",
                    "Migration was incremental by design. Teams adopted Arc component by component, replacing their own implementations as they touched each area in normal sprint work. No 'migration sprints' — those never survive contact with product roadmaps.",
                    "The CI pipeline runs visual regression tests against 200+ component states on every PR. A screenshot diff has to be explicitly approved before a component version can be released. This single gate eliminated 90% of the 'it looked fine in Storybook' incidents.",
                ],
            },
            {
                id: "outcome",
                label: "Outcome",
                heading: "90% fewer inconsistencies. 45% faster UI work.",
                body: [
                    "Six months post-launch: UI inconsistencies reduced by 90% across the product. New feature UI development time dropped by 45% — teams spent less time solving solved problems and more time solving new ones.",
                    "The token system enabled a dark mode rollout that would have taken months to implement across three codebases. With Arc, it took three weeks: update the token values, test, ship.",
                    "Arc is now maintained by a cross-functional team of 8. The design system went from a project to an institution.",
                ],
                pullQuote: "Dark mode: three weeks, not three months. That's what a token system buys you.",
            },
        ],
    },

    "motion-system": {
        meta: {
            title: "Motion System",
            category: "AI Projects",
            year: "2023",
            role: "Design Engineer & Researcher",
            timeline: "Q3 2023 – Q4 2023",
            image: "/project-motion.jpg",
            intro:
                "Motion design in product teams is usually a game of telephone — designers intent one thing, developers implement another, and users feel a third. The Motion System ended that by giving design and engineering a single, shared vocabulary for how things should move.",
            tags: ["Framer Motion", "AI", "Design Systems", "TypeScript", "Figma", "Storybook"],
        },
        sections: [
            {
                id: "challenge",
                label: "The Challenge",
                heading: "Every developer reinventing the spring.",
                body: [
                    "Motion was the orphan of the design system. Tokens existed for color and spacing, but animation was specified in prose: 'smoothly', 'quickly', 'with a bounce'. Every developer interpreted those words differently. Every component had different easing curves, different durations, different spring configurations.",
                    "The result wasn't just inconsistency — it was drag. Teams spent disproportionate time on animation polish that should have been solved once, universally.",
                ],
                pullQuote: "Describing motion in words is like describing color in words. Precise language for an inherently physical experience.",
            },
            {
                id: "thinking",
                label: "The Thinking",
                heading: "Motion as a token system, not a style guide.",
                body: [
                    "The insight was that motion has the same structural properties as color: it can be systematized into tokens (duration, easing, spring config), combined into semantic aliases (transition-enter, transition-exit, feedback-tap), and consumed by components without each component knowing the underlying values.",
                    "The AI layer emerged from a different observation: the 'right' motion for a component isn't context-independent. A tooltip appearing near the cursor should move differently from a modal entering from off-screen. An AI classifier trained on motion design principles could recommend appropriate tokens based on component semantics.",
                ],
            },
            {
                id: "architecture",
                label: "Architecture",
                heading: "Tokens + semantics + context-aware AI.",
                body: [
                    "Layer 1: Primitive tokens. Duration scale (50ms, 100ms, 200ms, 300ms, 500ms, 800ms), easing library (linear, ease-out, ease-in-out, spring variants with stiffness/damping/mass), and named spring configs tuned for common interaction patterns.",
                    "Layer 2: Semantic aliases. Component-purpose tokens that map to primitives: `motion.enter.short`, `motion.feedback.immediate`, `motion.layout.smooth`. Components consume semantics, not primitives.",
                    "Layer 3: AI recommendation. A lightweight classifier trained on a dataset of 400 annotated component interactions. Input: component type, trigger type, direction of movement. Output: confidence-ranked token recommendations with rationale. Integrated as a Figma plugin that annotates motion specs during design.",
                ],
                pullQuote: "The right easing curve for a component isn't a preference — it's a physics problem.",
            },
            {
                id: "execution",
                label: "Execution",
                heading: "Training data from the real world.",
                body: [
                    "The hardest part was the training dataset. I collected 400 interactions from 80 well-regarded products, coded each by component type, trigger, direction, and quality rating, and added rationale annotations. Two external motion designers validated the codings.",
                    "The Figma plugin was built using the Figma Plugin API and runs inference client-side using a quantized ONNX model — no API calls, instant results, no data leaving the user's machine. The model is 1.2MB, fine-tuned from a general-purpose text classifier.",
                    "Integration with Framer Motion was the final piece: a useMotionToken hook that resolves semantic token names to Framer Motion transition configs at runtime, respecting the user's prefers-reduced-motion setting automatically.",
                ],
            },
            {
                id: "outcome",
                label: "Outcome",
                heading: "60% less time on motion spec. 91% consistency.",
                body: [
                    "Teams using the system reduced time spent on motion specification by 60% per component. Motion consistency across the product, measured through a blind user study, improved from 42% to 91%.",
                    "The AI recommendation feature had an acceptance rate of 73% in the first month — meaning that when the system suggested a motion configuration, designers accepted it without modification almost three quarters of the time.",
                    "The system has been presented at two internal design engineering conferences and is being adapted by two other product organizations within the same company.",
                ],
                pullQuote: "73% acceptance rate. When AI earns trust, it gets used.",
            },
        ],
    },
};

/* ─── Page ────────────────────────────────────────────────────── */
export async function generateStaticParams() {
    return Object.keys(STUDIES).map((slug) => ({ slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const study = STUDIES[slug];
    return {
        title: study ? `${study.meta.title} — Case Study` : "Case Study",
        description: study?.meta.intro?.slice(0, 155) ?? "Project case study.",
    };
}

export default async function CaseStudyPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const study = STUDIES[slug];

    if (!study) {
        return (
            <main
                style={{ paddingTop: 140, padding: "140px 5vw", minHeight: "100vh" }}
            >
                <p style={{ color: "#A0A0A8", marginBottom: 24 }}>
                    Case study not found.
                </p>
                <Link
                    href="/work"
                    style={{
                        color: "#7C3AED",
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.8rem",
                        textDecoration: "none",
                    }}
                >
                    ← Back to Work
                </Link>
            </main>
        );
    }

    return <CaseStudyLayout meta={study.meta} sections={study.sections} />;
}
