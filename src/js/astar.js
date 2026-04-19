import { PriorityQueue } from "./priorityQueue.js";
import { Heuristics } from "./heuristic.js";
import { STATE } from "./grid.js";

const SQRT2 = Math.SQRT2;

function stepCost(a, b) {
	return a.x === b.x || a.y === b.y ? 1 : SQRT2;
}

export function* solve(algo, grid, heuristicName = "manhattan", options = {}) {
	const { allowDiagonal = false } = options;
	const hFn = Heuristics[heuristicName] || Heuristics.manhattan;
	const start = grid.start,
		goal = grid.goal;

	// Algorithm-specific priority function
	const priorityOf = (cell, gVal) => {
		switch (algo) {
			case "bfs":
				return gVal; // queue-like
			case "dijkstra":
				return gVal;
			case "greedy":
				return hFn(cell, goal);
			case "astar":
				return gVal + hFn(cell, goal);
			default:
				return gVal + hFn(cell, goal);
		}
	};

	start.g = 0;
	start.h = hFn(start, goal);
	start.f = priorityOf(start, 0);

	const open = new PriorityQueue();
	open.push(start, start.f);
	start.state = STATE.OPEN;

	yield { type: "init", current: start, openSize: 1, closedSize: 0 };

	while (!open.isEmpty()) {
		const current = open.pop();
		if (current.state === STATE.CLOSED) continue;
		current.state =
			current === start || current === goal ? current.state : STATE.CLOSED;

		yield {
			type: "visit",
			current,
			openSize: open.size(),
			f: current.f,
			g: current.g,
			h: current.h,
		};

		if (current === goal) {
			const path = reconstructPath(goal);
			for (const c of path) if (c !== start && c !== goal) c.state = STATE.PATH;
			yield { type: "found", path, length: path.length };
			return;
		}

		for (const n of grid.neighbors(current, { allowDiagonal })) {
			if (n.state === STATE.CLOSED) continue;
			const ng = current.g + stepCost(current, n);
			if (ng < n.g) {
				n.g = ng;
				n.h = hFn(n, goal);
				n.f = priorityOf(n, ng);
				n.parent = current;
				if (n.state !== STATE.START && n.state !== STATE.GOAL)
					n.state = STATE.OPEN;
				open.push(n, n.f);
			}
		}
	}

	yield { type: "fail" };
}

export function reconstructPath(goal) {
	const path = [];
	let c = goal;
	while (c) {
		path.push(c);
		c = c.parent;
	}
	return path.reverse();
}
