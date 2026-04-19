export const STATE = {
	EMPTY: "empty",
	WALL: "wall",
	START: "start",
	GOAL: "goal",
	OPEN: "open",
	CLOSED: "closed",
	PATH: "path",
};

export class GridModel {
	constructor(rows, cols) {
		this.rows = rows;
		this.cols = cols;
		this.cells = [];
		for (let y = 0; y < rows; y++) {
			const row = [];
			for (let x = 0; x < cols; x++) {
				row.push(this._makeCell(x, y));
			}
			this.cells.push(row);
		}
		this.start = this.cells[0][0];
		this.goal = this.cells[rows - 1][cols - 1];
		this.start.state = STATE.START;
		this.goal.state = STATE.GOAL;
	}

	_makeCell(x, y) {
		return {
			x,
			y,
			isWall: false,
			g: Infinity,
			h: 0,
			f: Infinity,
			parent: null,
			state: STATE.EMPTY,
		};
	}

	// 범위 내 셀 반환, 범위 외면 null
	getCell(x, y) {
		if (x < 0 || y < 0 || x >= this.cols || y >= this.rows) return null;
		return this.cells[y][x];
	}

	// A* 실행 후 초기화: g, h, f, parent 리셋, 벽/시작/골 제외
	reset() {
		for (const row of this.cells)
			for (const c of row) {
				c.g = Infinity;
				c.h = 0;
				c.f = Infinity;
				c.parent = null;
				c.state = c.isWall
					? STATE.WALL
					: c === this.start
						? STATE.START
						: c === this.goal
							? STATE.GOAL
							: STATE.EMPTY;
			}
	}

	// 모든 벽 제거
	clearWalls() {
		for (const row of this.cells)
			for (const c of row) {
				if (c.isWall) {
					c.isWall = false;
					c.state = STATE.EMPTY;
				}
			}
		this.reset();
	}

	// 시작/골 셀은 벽 불가
	toggleWall(x, y) {
		const c = this.getCell(x, y);
		if (!c || c === this.start || c === this.goal) return;
		c.isWall = !c.isWall;
		c.state = c.isWall ? STATE.WALL : STATE.EMPTY;
	}

	// 벽이거나 골 위치면 실패
	setStart(x, y) {
		const c = this.getCell(x, y);
		if (!c || c.isWall || c === this.goal) return;
		this.start.state = STATE.EMPTY;
		this.start = c;
		c.state = STATE.START;
	}

	// 벽이거나 시작 위치면 실패
	setGoal(x, y) {
		const c = this.getCell(x, y);
		if (!c || c.isWall || c === this.start) return;
		this.goal.state = STATE.EMPTY;
		this.goal = c;
		c.state = STATE.GOAL;
	}

	// 네이버 반환: allowDiagonal 옵션으로 대각선 포함 여부 결정, 벽 제외
	neighbors(cell, { allowDiagonal = false } = {}) {
		const deltas = allowDiagonal
			? [
					[-1, -1],
					[0, -1],
					[1, -1],
					[-1, 0],
					[1, 0],
					[-1, 1],
					[0, 1],
					[1, 1],
				]
			: [
					[0, -1],
					[-1, 0],
					[1, 0],
					[0, 1],
				];
		const out = [];
		for (const [dx, dy] of deltas) {
			const n = this.getCell(cell.x + dx, cell.y + dy);
			if (n && !n.isWall) out.push(n);
		}
		return out;
	}
}
