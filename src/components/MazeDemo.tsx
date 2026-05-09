import { useEffect, useMemo, useRef, useState } from "react";
import {
  INITIAL_MAZE, bfs, cloneMaze, direction, findAllFood,
  findNearestFood, findStart, type Pos, type Maze,
} from "@/lib/bfs";

type Status = "Ready" | "Searching with BFS" | "Moving" | "Food Collected" | "Completed";

type LogEntry = { id: number; text: string; kind: "info" | "ok" | "move" | "search" };

export function MazeDemo() {
  const rows = INITIAL_MAZE.length;
  const cols = INITIAL_MAZE[0].length;

  const [maze, setMaze] = useState<Maze>(() => cloneMaze(INITIAL_MAZE));
  const [pac, setPac] = useState<Pos>(() => findStart(INITIAL_MAZE));
  const [foods, setFoods] = useState<Pos[]>(() => findAllFood(INITIAL_MAZE));
  const [target, setTarget] = useState<Pos | null>(null);
  const [path, setPath] = useState<Pos[]>([]);
  const [visited, setVisited] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<Status>("Ready");
  const [moves, setMoves] = useState(0);
  const [collected, setCollected] = useState(0);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState(220); // ms per step
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const logIdRef = useRef(0);
  const stepRef = useRef(0); // index in current path

  const totalFood = useMemo(() => findAllFood(INITIAL_MAZE).length, []);

  const log = (text: string, kind: LogEntry["kind"] = "info") => {
    setLogs(l => [...l.slice(-80), { id: ++logIdRef.current, text, kind }]);
  };

  const reset = () => {
    setMaze(cloneMaze(INITIAL_MAZE));
    setPac(findStart(INITIAL_MAZE));
    setFoods(findAllFood(INITIAL_MAZE));
    setTarget(null);
    setPath([]);
    setVisited(new Set());
    setStatus("Ready");
    setMoves(0);
    setCollected(0);
    setRunning(false);
    setLogs([]);
    stepRef.current = 0;
    log("Maze reset. Pac-Man at (1, 1). Total food items: " + totalFood, "info");
  };

  useEffect(() => { reset(); }, []);

  // Compute next path when needed
  const ensurePath = (): boolean => {
    if (path.length && stepRef.current < path.length - 1) return true;
    if (foods.length === 0) {
      setStatus("Completed");
      setRunning(false);
      log(`All food collected using BFS! Total moves: ${moves}`, "ok");
      return false;
    }
    setStatus("Searching with BFS");
    log("Searching nearest food using BFS...", "search");
    const { food, path: p } = findNearestFood(maze, pac, foods);
    if (!food || p.length === 0) {
      log("No reachable food remaining. Stopping.", "info");
      setRunning(false);
      return false;
    }
    setTarget(food);
    setPath(p);
    setVisited(new Set(p.map(([r, c]) => `${r},${c}`)));
    stepRef.current = 0;
    log(`Target food selected: (${food[0]}, ${food[1]})`, "search");
    log(`Shortest path found: ${p.length - 1} steps`, "search");
    setStatus("Moving");
    return true;
  };

  // Perform exactly one move along current path
  const stepOnce = () => {
    if (status === "Completed") return;
    if (!ensurePath()) return;
    const p = pathRef.current;
    const idx = stepRef.current;
    if (idx >= p.length - 1) return;
    const from = p[idx];
    const to = p[idx + 1];
    stepRef.current = idx + 1;

    setPac(to);
    setMoves(m => m + 1);
    setMaze(prev => {
      const m = cloneMaze(prev);
      m[from[0]][from[1]] = '*';
      m[to[0]][to[1]] = 'P';
      return m;
    });
    log(`Move ${direction(from, to)}`, "move");

    // Reached target
    if (target && to[0] === target[0] && to[1] === target[1]) {
      const remaining = foods.filter(f => !(f[0] === target[0] && f[1] === target[1]));
      setFoods(remaining);
      setCollected(c => c + 1);
      setStatus("Food Collected");
      log(`Food collected at (${target[0]}, ${target[1]})`, "ok");
      log(`Remaining food: ${remaining.length}`, "info");
      setTarget(null);
      setPath([]);
      setVisited(new Set());
      stepRef.current = 0;
      if (remaining.length === 0) {
        setStatus("Completed");
        setRunning(false);
        log("All food collected using BFS!", "ok");
      }
    }
  };

  // Keep refs in sync so timer always sees fresh state
  const pathRef = useRef<Pos[]>([]);
  useEffect(() => { pathRef.current = path; }, [path]);

  // Auto-run timer
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => stepOnce(), speed);
    return () => clearInterval(id);
  }, [running, speed, path, foods, target, maze, pac, status]);

  const start = () => {
    if (status === "Completed") reset();
    setRunning(true);
    if (status === "Ready") log(`Pac-Man starts at: (${pac[0]}, ${pac[1]})`, "info");
  };

  // Render helpers
  const pathSet = useMemo(
    () => new Set(path.map(([r, c]) => `${r},${c}`)),
    [path]
  );

  return (
    <div className="grid lg:grid-cols-[1fr_320px] gap-6">
      {/* Maze */}
      <div className="rounded-xl bg-card p-4 shadow-card border border-border">
        <div
          className="mx-auto grid gap-[2px] bg-background p-3 rounded-lg"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            maxWidth: 720,
          }}
        >
          {maze.flatMap((row, r) =>
            row.map((cell, c) => {
              const k = `${r},${c}`;
              const isPac = pac[0] === r && pac[1] === c;
              const isTarget = target && target[0] === r && target[1] === c;
              const onPath = pathSet.has(k) && !isPac;
              const isWall = cell === '#';
              const isFood = cell === 'F';
              const isVisited = cell === '*';

              let bg = "bg-secondary/40";
              if (isWall) bg = "bg-wall";
              else if (onPath) bg = "bg-bfs/25";
              else if (isVisited) bg = "bg-visited/40";

              return (
                <div
                  key={k}
                  className={`aspect-square rounded-[4px] ${bg} relative flex items-center justify-center transition-colors`}
                >
                  {isWall && <div className="absolute inset-0 rounded-[4px] bg-wall border border-border/40" />}
                  {isFood && !isPac && (
                    <div
                      className={`w-2 h-2 rounded-full bg-food ${isTarget ? "pulse-food shadow-glow-pacman" : ""}`}
                    />
                  )}
                  {onPath && !isFood && !isPac && (
                    <div className="w-1.5 h-1.5 rounded-full bg-path/80 path-glow" />
                  )}
                  {isPac && (
                    <div className="w-[78%] h-[78%] rounded-full bg-pacman-gradient shadow-glow-pacman pac-chomp" />
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Controls */}
        <div className="mt-5 flex flex-wrap items-center gap-2 justify-center">
          <button
            onClick={start}
            disabled={running}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 transition disabled:opacity-50"
          >
            ▶ Start BFS Demo
          </button>
          <button
            onClick={() => setRunning(false)}
            disabled={!running}
            className="px-4 py-2 rounded-md bg-secondary text-secondary-foreground hover:opacity-90 transition disabled:opacity-50"
          >
            ❚❚ Pause
          </button>
          <button
            onClick={() => { setRunning(false); setTimeout(stepOnce, 0); }}
            className="px-4 py-2 rounded-md bg-secondary text-secondary-foreground hover:opacity-90 transition"
          >
            → Next Step
          </button>
          <button
            onClick={reset}
            className="px-4 py-2 rounded-md border border-border hover:bg-secondary/50 transition"
          >
            ⟳ Reset
          </button>
          <label className="flex items-center gap-2 text-sm text-muted-foreground ml-2">
            Speed
            <input
              type="range"
              min={60}
              max={600}
              step={20}
              value={speed}
              onChange={e => setSpeed(Number(e.target.value))}
              className="accent-[var(--color-primary)]"
            />
          </label>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-3 justify-center text-xs text-muted-foreground">
          <Legend swatch={<div className="w-3 h-3 rounded-full bg-pacman-gradient" />} label="Pac-Man Agent" />
          <Legend swatch={<div className="w-2.5 h-2.5 rounded-full bg-food" />} label="Food" />
          <Legend swatch={<div className="w-3 h-3 rounded-sm bg-bfs/40" />} label="BFS Path" />
          <Legend swatch={<div className="w-3 h-3 rounded-sm bg-visited/40" />} label="Visited" />
          <Legend swatch={<div className="w-3 h-3 rounded-sm bg-wall border border-border" />} label="Wall" />
        </div>
      </div>

      {/* Status panel */}
      <aside className="rounded-xl bg-card p-5 shadow-card border border-border space-y-3">
        <h3 className="text-sm uppercase tracking-wider text-muted-foreground">Agent Status</h3>
        <StatusPill status={status} />
        <Stat label="Current position" value={`(${pac[0]}, ${pac[1]})`} />
        <Stat label="Current target" value={target ? `(${target[0]}, ${target[1]})` : "—"} />
        <Stat label="Remaining food" value={`${foods.length}`} />
        <Stat label="Food collected" value={`${collected} / ${totalFood}`} />
        <Stat label="Total moves" value={`${moves}`} />
        <Stat label="Current path length" value={`${path.length ? path.length - 1 : 0} steps`} />

        {/* Logs */}
        <div className="pt-2">
          <h4 className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Console Output</h4>
          <div className="h-56 overflow-auto rounded-md bg-background border border-border p-3 font-mono text-[11px] leading-relaxed">
            {logs.length === 0 && <div className="text-muted-foreground">// Waiting for Start...</div>}
            {logs.map(l => (
              <div
                key={l.id}
                className={
                  l.kind === "ok" ? "text-path"
                  : l.kind === "search" ? "text-bfs"
                  : l.kind === "move" ? "text-pacman"
                  : "text-muted-foreground"
                }
              >
                &gt; {l.text}
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

function Legend({ swatch, label }: { swatch: React.ReactNode; label: string }) {
  return <div className="flex items-center gap-1.5">{swatch}<span>{label}</span></div>;
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-mono text-foreground">{value}</span>
    </div>
  );
}

function StatusPill({ status }: { status: Status }) {
  const cls =
    status === "Completed" ? "bg-path/20 text-path border-path/40" :
    status === "Moving" ? "bg-pacman/20 text-pacman border-pacman/40" :
    status === "Searching with BFS" ? "bg-bfs/20 text-bfs border-bfs/40" :
    status === "Food Collected" ? "bg-path/20 text-path border-path/40" :
    "bg-secondary text-muted-foreground border-border";
  return (
    <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium ${cls}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {status}
    </div>
  );
}
