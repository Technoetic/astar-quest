// main.js — Entry point for A* Quest Tutorial
import { GridModel } from "./grid.js";
import { CanvasRenderer } from "./renderer.js";
import { Controller } from "./controller.js";
import { solve } from "./astar.js";

// Canvas cell colors — match CSS token hex values exactly
const COLORS = {
	empty: "#f9fafb",
	wall: "#111827",
	start: "#10b981",
	goal: "#ef4444",
	open: "#60a5fa",
	closed: "#c4b5fd",
	path: "#22c55e",
	grid: "#e5e7eb",
};

// Detect reduced-motion preference
const prefersReducedMotion = window.matchMedia(
	"(prefers-reduced-motion: reduce)",
).matches;

// ----------------------------------------------------------------
// initPlayground — full interactive §7 canvas
// ----------------------------------------------------------------
function initPlayground(container) {
	const canvas = container.querySelector("canvas");
	if (!canvas) return;
	const panel = container.querySelector(".panel");
	const rows = +container.dataset.rows || 20;
	const cols = +container.dataset.cols || 30;

	const cellSize = Math.max(
		16,
		Math.floor(Math.min((container.clientWidth - 32) / cols, 480 / rows)),
	);

	const grid = new GridModel(rows, cols);
	const renderer = new CanvasRenderer(canvas, cellSize, COLORS);
	renderer.resize(grid);
	renderer.draw(grid);

	const controller = new Controller({ grid, renderer, panelEl: panel });
	if (panel) bindPanelEvents(panel, controller);
	bindStatsEvents(container, controller);

	// Mobile bottom-sheet toggle
	const sheetToggle = container.querySelector('[data-action="panel-toggle"]');
	if (sheetToggle && panel) {
		sheetToggle.addEventListener("click", () => {
			panel.classList.toggle("panel--open");
			const expanded = panel.classList.contains("panel--open");
			sheetToggle.setAttribute("aria-expanded", String(expanded));
		});
	}

	// Store on element for IntersectionObserver access
	container._controller = controller;
}

// ----------------------------------------------------------------
// initDemo — small auto-play demo canvas for §3–§6, §8
// ----------------------------------------------------------------
function initDemo(container) {
	// container may be the canvas itself (data-astar-demo on <canvas>)
	// or a wrapper element containing a <canvas>
	const isCanvas = container.tagName === "CANVAS";
	const canvas = isCanvas ? container : container.querySelector("canvas");
	if (!canvas) return;

	// data-* attributes are always on container (the element with data-astar-demo)
	const algo = container.dataset.astarDemo || "astar";
	const heuristic = container.dataset.heuristic || "manhattan";
	const rows = +container.dataset.rows || 10;
	const cols = +container.dataset.cols || 10;
	const startX = +(container.dataset.startX ?? 0);
	const startY = +(container.dataset.startY ?? 0);
	const goalX = +(container.dataset.goalX ?? cols - 1);
	const goalY = +(container.dataset.goalY ?? rows - 1);

	// For canvas elements, measure the parent for available size
	// Walk up to find an element with a known width (aspect-ratio parents may have height=0)
	const measureEl = isCanvas ? canvas.parentElement || canvas : container;
	let availW = measureEl.clientWidth || 0;
	if (!availW && measureEl.parentElement)
		availW = measureEl.parentElement.clientWidth || 0;
	if (!availW) availW = 300;
	const availH = measureEl.clientHeight || Math.round((availW * 3) / 5) || 200;
	const cellSize = Math.floor(Math.min(availW / cols, availH / rows, 28));

	const grid = new GridModel(rows, cols);
	grid.setStart(startX, startY);
	grid.setGoal(goalX, goalY);

	const renderer = new CanvasRenderer(canvas, Math.max(cellSize, 12), COLORS);
	renderer.resize(grid);
	renderer.draw(grid);

	// Expose for observer — always store on container (the observed element)
	container._demoState = {
		grid,
		renderer,
		algo,
		heuristic,
		timer: null,
		iter: null,
		running: false,
	};
}

function runDemo(container) {
	const s = container._demoState;
	if (!s || s.running) return;
	s.running = true;

	const loop = () => {
		s.grid.reset();
		s.renderer.draw(s.grid);
		s.iter = solve(s.algo, s.grid, s.heuristic, { allowDiagonal: false });
		step();
	};

	const step = () => {
		if (!s.running) return;
		const { value, done } = s.iter.next();
		if (done || !value) {
			s.timer = setTimeout(loop, 1200);
			return;
		}
		s.renderer.draw(s.grid);
		if (value.type === "found" || value.type === "fail") {
			s.timer = setTimeout(loop, 1200);
		} else {
			s.timer = setTimeout(step, 60);
		}
	};

	loop();
}

function stopDemo(container) {
	const s = container._demoState;
	if (!s) return;
	s.running = false;
	clearTimeout(s.timer);
	s.timer = null;
}

// ----------------------------------------------------------------
// bindPanelEvents — wire data-action / data-input controls
// ----------------------------------------------------------------
function bindPanelEvents(panel, controller) {
	panel
		.querySelector('[data-action="start"]')
		?.addEventListener("click", () => controller.start());

	panel
		.querySelector('[data-action="pause"]')
		?.addEventListener("click", () => {
			if (controller.paused) controller.resume();
			else controller.pause();
		});

	panel
		.querySelector('[data-action="reset"]')
		?.addEventListener("click", () => controller.reset());

	panel
		.querySelector('[data-action="clear"]')
		?.addEventListener("click", () => {
			controller.grid.clearWalls();
			controller.renderer.draw(controller.grid);
		});

	const algoSel = panel.querySelector('[data-input="algo"]');
	algoSel?.addEventListener("change", (e) =>
		controller.setAlgo(e.target.value),
	);

	const heurSel = panel.querySelector('[data-input="heuristic"]');
	heurSel?.addEventListener("change", (e) =>
		controller.setHeuristic(e.target.value),
	);

	const diagCb = panel.querySelector('[data-input="diagonal"]');
	diagCb?.addEventListener("change", (e) =>
		controller.setDiagonal(e.target.checked),
	);

	const speedEl = panel.querySelector('[data-input="speed"]');
	const speedVal = panel.querySelector(".slider-value");
	speedEl?.addEventListener("input", (e) => {
		const ms = +e.target.value;
		controller.setSpeed(ms);
		if (speedVal) speedVal.textContent = `${ms}ms`;
	});
}

// ----------------------------------------------------------------
// bindStatsEvents — listen for astar:step → update stats DOM
// ----------------------------------------------------------------
function bindStatsEvents(container, _controller) {
	const exploredEl = container.querySelector(".stats-explored");
	const pathEl = container.querySelector(".stats-path");
	const liveEl = document.getElementById("live");
	let lastStatsUpdate = 0;

	document.addEventListener("astar:step", (e) => {
		const now =
			typeof performance !== "undefined" ? performance.now() : Date.now();
		if (now - lastStatsUpdate < 100) return;
		lastStatsUpdate = now;
		if (exploredEl) exploredEl.textContent = e.detail.exploredCount ?? 0;
	});

	document.addEventListener("astar:done", (e) => {
		const explored = e.detail.exploredCount ?? 0;
		const pathLen = e.detail.path ? e.detail.path.length : 0;
		if (exploredEl) exploredEl.textContent = explored;
		if (pathEl) pathEl.textContent = pathLen;
		if (liveEl) {
			liveEl.textContent =
				e.detail.type === "found"
					? `경로 완료: 탐색 ${explored}개, 경로 길이 ${pathLen}`
					: "경로를 찾을 수 없어요";
		}
	});

	document.addEventListener("astar:start", () => {
		if (exploredEl) exploredEl.textContent = "0";
		if (pathEl) pathEl.textContent = "—";
	});
}

// ----------------------------------------------------------------
// bindNav — scroll progress bar
// ----------------------------------------------------------------
function bindNav() {
	const bar = document.querySelector(".app-progress");
	if (!bar) return;

	const update = () => {
		const scrolled = window.scrollY;
		const maxScroll =
			document.documentElement.scrollHeight - window.innerHeight;
		const pct = maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0;
		bar.style.width = `${pct.toFixed(2)}%`;
	};

	window.addEventListener("scroll", update, { passive: true });
	update();

	// Active nav link tracking
	const sections = document.querySelectorAll("section[id]");
	const navLinks = document.querySelectorAll('.app-nav a[href^="#"]');

	if (sections.length && navLinks.length) {
		const obs = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					navLinks.forEach((a) => {
						const active = a.getAttribute("href") === `#${entry.target.id}`;
						a.setAttribute("aria-current", active ? "true" : "false");
					});
				});
			},
			{ rootMargin: "-40% 0px -55% 0px" },
		);
		for (const s of sections) obs.observe(s);
	}
}

// ----------------------------------------------------------------
// IntersectionObserver — reveal + demo auto-play
// ----------------------------------------------------------------
function bindIntersection() {
	// Reveal animation
	const revealEls = document.querySelectorAll(".reveal");
	if (revealEls.length) {
		const revealObs = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						entry.target.classList.add("is-visible");
						revealObs.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.12 },
		);
		for (const el of revealEls) revealObs.observe(el);
	}

	// Demo auto-play (skip if reduced motion)
	const demoContainers = document.querySelectorAll("[data-astar-demo]");
	if (demoContainers.length && !prefersReducedMotion) {
		const demoObs = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) runDemo(entry.target);
					else stopDemo(entry.target);
				});
			},
			{ threshold: 0.3 },
		);
		for (const el of demoContainers) demoObs.observe(el);
	}
}

// ----------------------------------------------------------------
// Hamburger menu (mobile)
// ----------------------------------------------------------------
function bindHamburger() {
	const btn = document.querySelector(".app-hamburger");
	const nav = document.querySelector(".app-nav");
	if (!btn || !nav) return;

	btn.addEventListener("click", () => {
		const expanded = btn.getAttribute("aria-expanded") === "true";
		btn.setAttribute("aria-expanded", String(!expanded));
		nav.classList.toggle("app-nav--open", !expanded);
	});
}

// ----------------------------------------------------------------
// Boot
// ----------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
	// Full playgrounds
	document.querySelectorAll("[data-astar-playground]").forEach(initPlayground);

	// Mini demos
	document.querySelectorAll("[data-astar-demo]").forEach(initDemo);

	bindNav();
	bindIntersection();
	bindHamburger();

	// Hero mini demo — auto-play immediately without waiting for IntersectionObserver
	const heroDemo =
		document.querySelector(".hero__mini-canvas [data-astar-demo]") ||
		document.querySelector(".hero__mini-canvas[data-astar-demo]");
	if (heroDemo && !prefersReducedMotion) runDemo(heroDemo);
});
