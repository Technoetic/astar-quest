import { solve } from "./astar.js";

export class Controller {
	constructor({
		grid,
		renderer,
		panelEl,
		algo = "astar",
		heuristic = "manhattan",
	}) {
		this.grid = grid;
		this.renderer = renderer;
		this.panelEl = panelEl;
		this.algo = algo;
		this.heuristic = heuristic;
		this.allowDiagonal = false;
		this.speedMs = 40;
		this.paused = false;
		this._raf = null;
		this._lastTick = null;
		this._iter = null;
		this._explored = 0;
		this._bindCanvasEvents();
	}

	_bindCanvasEvents() {
		const cv = this.renderer.canvas;
		let mode = null; // 'wall', 'unwall', 'moveStart', 'moveGoal'
		const getCell = (e) => {
			const rect = cv.getBoundingClientRect();
			const px = (e.clientX - rect.left) * (cv.width / rect.width);
			const py = (e.clientY - rect.top) * (cv.height / rect.height);
			const { x, y } = this.renderer.cellAtPoint(px, py);
			return this.grid.getCell(x, y);
		};
		cv.addEventListener("pointerdown", (e) => {
			const c = getCell(e);
			if (!c) return;
			if (c === this.grid.start) mode = "moveStart";
			else if (c === this.grid.goal) mode = "moveGoal";
			else {
				mode = c.isWall ? "unwall" : "wall";
				this._applyMode(c, mode);
			}
			cv.setPointerCapture(e.pointerId);
		});
		cv.addEventListener("pointermove", (e) => {
			if (!mode) return;
			const c = getCell(e);
			if (!c) return;
			this._applyMode(c, mode);
		});
		cv.addEventListener("pointerup", () => {
			mode = null;
			this.renderer.draw(this.grid);
		});
	}

	_applyMode(cell, mode) {
		if (
			mode === "wall" &&
			!cell.isWall &&
			cell !== this.grid.start &&
			cell !== this.grid.goal
		)
			this.grid.toggleWall(cell.x, cell.y);
		else if (mode === "unwall" && cell.isWall)
			this.grid.toggleWall(cell.x, cell.y);
		else if (mode === "moveStart") this.grid.setStart(cell.x, cell.y);
		else if (mode === "moveGoal") this.grid.setGoal(cell.x, cell.y);
		this.renderer.draw(this.grid);
	}

	setAlgo(name) {
		this.algo = name;
	}
	setHeuristic(name) {
		this.heuristic = name;
	}
	setSpeed(ms) {
		this.speedMs = ms;
	}
	setDiagonal(on) {
		this.allowDiagonal = on;
	}

	start() {
		this.reset();
		this._iter = solve(this.algo, this.grid, this.heuristic, {
			allowDiagonal: this.allowDiagonal,
		});
		this.paused = false;
		this._explored = 0;
		this._lastTick = null;
		document.dispatchEvent(
			new CustomEvent("astar:start", { detail: { algo: this.algo } }),
		);
		this._tick();
	}

	pause() {
		this.paused = true;
		if (this._raf) cancelAnimationFrame(this._raf);
		this._raf = null;
	}
	resume() {
		if (this._iter) {
			this.paused = false;
			this._lastTick = null;
			this._tick();
		}
	}

	reset() {
		this.pause();
		this.grid.reset();
		this.renderer.draw(this.grid);
		this._iter = null;
		this._explored = 0;
	}

	_tick() {
		if (this.paused || !this._iter) return;
		const now = typeof performance !== "undefined" ? performance.now() : Date.now();
		if (this._lastTick === null) this._lastTick = now - this.speedMs;
		const elapsed = now - this._lastTick;
		if (elapsed >= this.speedMs) {
			this._lastTick = now;
			const { value: step, done } = this._iter.next();
			if (done) return;
			if (step.type === "visit") this._explored++;
			this.renderer.draw(this.grid);
			document.dispatchEvent(
				new CustomEvent("astar:step", {
					detail: { ...step, exploredCount: this._explored },
				}),
			);
			if (step.type === "found" || step.type === "fail") {
				document.dispatchEvent(
					new CustomEvent("astar:done", {
						detail: { ...step, exploredCount: this._explored },
					}),
				);
				this._iter = null;
				return;
			}
		}
		this._raf = requestAnimationFrame(() => this._tick());
	}
}
