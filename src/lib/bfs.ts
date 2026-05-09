// BFS algorithm — ported from the university Python reference.
// Pure functions; no side effects.

export type Cell = '#' | '.' | 'P' | 'F' | '*';
export type Pos = [number, number];
export type Maze = Cell[][];

export const INITIAL_MAZE: Maze = [
  ['#','#','#','#','#','#','#','#','#','#','#','#'],
  ['#','P','.','.','.','#','.','.','.','.','F','#'],
  ['#','.','#','#','.','#','.','#','#','.','#','#'],
  ['#','.','#','F','.','.','.','.','#','.','.','#'],
  ['#','.','.','.','#','#','#','.','#','#','.','#'],
  ['#','#','#','.','#','F','.','.','.','.','.','#'],
  ['#','.','.','.','.','.','#','#','#','.','#','#'],
  ['#','.','#','#','#','.','#','F','.','.','.','#'],
  ['#','.','.','.','.','.','.','.','#','#','.','#'],
  ['#','#','#','#','#','#','#','#','#','#','#','#'],
];

export const cloneMaze = (m: Maze): Maze => m.map(r => [...r]);

export const findStart = (m: Maze): Pos => {
  for (let r = 0; r < m.length; r++)
    for (let c = 0; c < m[0].length; c++)
      if (m[r][c] === 'P') return [r, c];
  throw new Error("No start");
};

export const findAllFood = (m: Maze): Pos[] => {
  const out: Pos[] = [];
  for (let r = 0; r < m.length; r++)
    for (let c = 0; c < m[0].length; c++)
      if (m[r][c] === 'F') out.push([r, c]);
  return out;
};

const key = (p: Pos) => `${p[0]},${p[1]}`;

// BFS shortest path from start to goal — returns path including start & goal.
export function bfs(maze: Maze, start: Pos, goal: Pos): Pos[] {
  const rows = maze.length, cols = maze[0].length;
  const visited = new Set<string>([key(start)]);
  const queue: { pos: Pos; path: Pos[] }[] = [{ pos: start, path: [start] }];
  const dirs: Pos[] = [[-1,0],[1,0],[0,-1],[0,1]];
  while (queue.length) {
    const { pos, path } = queue.shift()!;
    if (pos[0] === goal[0] && pos[1] === goal[1]) return path;
    for (const [dr, dc] of dirs) {
      const nr = pos[0] + dr, nc = pos[1] + dc;
      if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
      const cell = maze[nr][nc];
      if (cell === '#') continue;
      const k = key([nr, nc]);
      if (visited.has(k)) continue;
      visited.add(k);
      queue.push({ pos: [nr, nc], path: [...path, [nr, nc]] });
    }
  }
  return [];
}

export function findNearestFood(maze: Maze, pac: Pos, foods: Pos[]) {
  let best: Pos | null = null, bestPath: Pos[] = [];
  for (const f of foods) {
    const p = bfs(maze, pac, f);
    if (p.length && (bestPath.length === 0 || p.length < bestPath.length)) {
      best = f; bestPath = p;
    }
  }
  return { food: best, path: bestPath };
}

export function direction(a: Pos, b: Pos): 'Up'|'Down'|'Left'|'Right' {
  const dr = b[0] - a[0];
  if (dr === -1) return 'Up';
  if (dr === 1) return 'Down';
  if (b[1] - a[1] === -1) return 'Left';
  return 'Right';
}
