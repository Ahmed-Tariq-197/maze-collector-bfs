import { createFileRoute } from "@tanstack/react-router";
import { MazeDemo } from "@/components/MazeDemo";
import { Logo } from "@/components/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pac-Man BFS Agent" },
      { name: "description", content: "AI agent that collects all food in a maze using Breadth-First Search (BFS) — AIE111 Engineering Code final project." },
      { property: "og:title", content: "Pac-Man BFS Agent" },
      { property: "og:description", content: "AI agent visualization using Breadth-First Search shortest path." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Hero />
      <Section id="demo" title="Live Maze Demo" subtitle="Pac-Man finds the nearest food using BFS and walks the shortest path automatically.">
        <MazeDemo />
      </Section>
      <Section id="epa" title="Environment, Percepts & Actions" subtitle="The formal AI-agent definition behind the demo.">
        <EPACards />
      </Section>
      <Section id="bfs" title="The BFS Algorithm" subtitle="Why Breadth-First Search guarantees the shortest path in this maze.">
        <BFSExplain />
      </Section>
      <Section id="decision" title="Decision-Making Timeline" subtitle="How the agent reasons from observation to collection.">
        <Timeline />
      </Section>
      <Section id="checklist" title="Project Requirements Checklist" subtitle="Mapping every deliverable to the AIE111 brief.">
        <Checklist />
      </Section>
      <Section id="team" title="Team Roles" subtitle="Five contributors, one academic deliverable.">
        <Team />
      </Section>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-background/80 border-b border-border">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <Logo size={34} />
          <div className="leading-tight">
            <div className="text-sm font-semibold">Pac-Man BFS Agent</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">AIE111 · AI Project</div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-5 text-sm text-muted-foreground">
          <a href="#demo" className="hover:text-foreground">Demo</a>
          <a href="#epa" className="hover:text-foreground">Agent</a>
          <a href="#bfs" className="hover:text-foreground">BFS</a>
          <a href="#decision" className="hover:text-foreground">Decision</a>
          <a href="#team" className="hover:text-foreground">Team</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-hero">
      <div className="max-w-7xl mx-auto px-5 pt-16 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card/60 text-xs text-muted-foreground mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          AIE111 · Engineering Code · Final Project
        </div>
        <div className="flex items-center justify-center gap-4 mb-5">
          <Logo size={64} />
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Pac-Man Food <span className="text-pacman">Collector Agent</span>
          </h1>
        </div>
        <p className="text-lg md:text-xl text-bfs font-medium">
          AI Agent Implementation Using Breadth-First Search (BFS)
        </p>
        <p className="mt-5 max-w-2xl mx-auto text-muted-foreground">
          An intelligent Pac-Man-style agent that observes a maze, finds the nearest food
          using BFS, and moves automatically through the shortest path.
        </p>
        <div className="mt-7 flex flex-wrap gap-2 justify-center">
          {["AI Agent", "BFS Algorithm", "Maze Environment", "Shortest Path Search"].map(b => (
            <span key={b} className="px-3 py-1 rounded-full border border-border bg-card/70 text-xs">
              {b}
            </span>
          ))}
        </div>
        <div className="mt-9">
          <a
            href="#demo"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-semibold shadow-glow-pacman hover:opacity-90 transition"
          >
            ▶ Watch the Agent Run
          </a>
        </div>
      </div>
    </section>
  );
}

function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="max-w-7xl mx-auto px-5 py-16">
      <div className="mb-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
        {subtitle && <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

function EPACards() {
  const items = [
    { t: "Environment", d: "A 2D grid maze containing walls, empty paths, food items, and Pac-Man's starting cell.", c: "text-bfs" },
    { t: "Percepts", d: "Pac-Man's current position, all remaining food locations, wall locations, and the four valid moves.", c: "text-pacman" },
    { t: "Actions", d: "Move Up · Move Down · Move Left · Move Right.", c: "text-path" },
    { t: "Goal", d: "Collect every food item using the shortest BFS path each time.", c: "text-pacman" },
  ];
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map(i => (
        <div key={i.t} className="rounded-xl bg-card border border-border p-5 shadow-card">
          <div className={`text-sm uppercase tracking-wider ${i.c} font-semibold`}>{i.t}</div>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{i.d}</p>
        </div>
      ))}
    </div>
  );
}

function BFSExplain() {
  const steps = ["Start Node", "Queue", "Explore Neighbors", "Mark Visited", "Reach Food", "Shortest Path"];
  const points = [
    "BFS uses a FIFO queue to explore cells in waves.",
    "It expands neighbors level by level — all 1-step cells, then 2, then 3.",
    "Walls and already-visited cells are skipped.",
    "The first time it reaches the goal, the path is guaranteed shortest in an unweighted maze.",
  ];
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="rounded-xl bg-card border border-border p-6 shadow-card">
        <h3 className="font-semibold mb-3">Why BFS?</h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {points.map(p => (
            <li key={p} className="flex gap-2">
              <span className="text-bfs mt-1">▸</span><span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl bg-card border border-border p-6 shadow-card">
        <h3 className="font-semibold mb-4">Algorithm Flow</h3>
        <div className="flex flex-wrap items-center gap-2">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className="px-3 py-2 rounded-md bg-bfs/15 border border-bfs/30 text-bfs text-sm font-medium">{s}</div>
              {i < steps.length - 1 && <span className="text-bfs">→</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Timeline() {
  const steps = [
    "Agent observes the maze.",
    "Agent identifies all remaining food items.",
    "Agent runs BFS to each food item.",
    "Agent compares path lengths.",
    "Agent selects the nearest food.",
    "Agent moves step by step along the BFS path.",
    "Agent collects the food.",
    "Agent repeats until all food is collected.",
  ];
  return (
    <ol className="relative border-l-2 border-bfs/30 ml-3 space-y-4">
      {steps.map((s, i) => (
        <li key={i} className="pl-6 relative">
          <span className="absolute -left-[13px] top-1 w-6 h-6 rounded-full bg-bfs text-accent-foreground text-xs font-bold flex items-center justify-center shadow-glow-bfs">
            {i + 1}
          </span>
          <p className="text-sm">{s}</p>
        </li>
      ))}
    </ol>
  );
}

function Checklist() {
  const items = [
    "Agent is clearly defined.",
    "Environment is specified.",
    "Percepts are identified.",
    "Actions are defined.",
    "Exactly one AI algorithm is used (BFS).",
    "BFS suitability is explained.",
    "Agent decision-making is demonstrated.",
    "Input and output examples are displayed.",
    "System is executable and produces clear results.",
  ];
  return (
    <div className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
      {items.map(i => (
        <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border">
          <span className="w-6 h-6 rounded-full bg-path/20 text-path flex items-center justify-center text-sm font-bold">✓</span>
          <span className="text-sm">{i}</span>
        </div>
      ))}
    </div>
  );
}

function Team() {
  const members = [
    { n: "Member 1", r: "Project idea & problem definition" },
    { n: "Member 2", r: "BFS algorithm implementation" },
    { n: "Member 3", r: "Maze design & testing" },
    { n: "Member 4", r: "Report writing & documentation" },
    { n: "Member 5", r: "Presentation & final review" },
  ];
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {members.map(m => (
        <div key={m.n} className="rounded-xl bg-card border border-border p-5 text-center shadow-card">
          <div className="mx-auto w-14 h-14 rounded-full bg-pacman-gradient flex items-center justify-center text-primary-foreground font-bold mb-3 shadow-glow-pacman">
            {m.n.split(" ")[1]}
          </div>
          <div className="font-semibold">{m.n}</div>
          <div className="text-xs text-muted-foreground mt-1">{m.r}</div>
        </div>
      ))}
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border mt-12">
      <div className="max-w-7xl mx-auto px-5 py-8 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <Logo size={22} />
          <span>Pac-Man BFS Agent · AIE111 Engineering Code</span>
        </div>
        <div>AI Agent Implementation · Breadth-First Search</div>
      </div>
    </footer>
  );
}
