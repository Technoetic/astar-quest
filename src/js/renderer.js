export class CanvasRenderer {
	constructor(canvas, cellSize, colors) {
		this.canvas = canvas;
		this.ctx = canvas.getContext("2d");
		this.cellSize = cellSize;
		this.colors = colors;
	}

	resize(grid) {
		const dpr = (typeof window !== "undefined" && window.devicePixelRatio) || 1;
		const cssW = grid.cols * this.cellSize;
		const cssH = grid.rows * this.cellSize;
		this.canvas.style.width = `${cssW}px`;
		this.canvas.style.height = `${cssH}px`;
		this.canvas.width = Math.round(cssW * dpr);
		this.canvas.height = Math.round(cssH * dpr);
		this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
	}

	draw(grid) {
		for (let y = 0; y < grid.rows; y++) {
			for (let x = 0; x < grid.cols; x++) {
				this.drawCell(grid.cells[y][x]);
			}
		}
		this.drawGridLines(grid);
	}

	drawCell(cell) {
		const { ctx, cellSize, colors } = this;
		ctx.fillStyle = colors[cell.state] || colors.empty;
		ctx.fillRect(cell.x * cellSize, cell.y * cellSize, cellSize, cellSize);
	}

	drawGridLines(grid) {
		const { ctx, cellSize, colors } = this;
		ctx.strokeStyle = colors.grid;
		ctx.lineWidth = 1;
		ctx.beginPath();
		for (let x = 0; x <= grid.cols; x++) {
			ctx.moveTo(x * cellSize + 0.5, 0);
			ctx.lineTo(x * cellSize + 0.5, grid.rows * cellSize);
		}
		for (let y = 0; y <= grid.rows; y++) {
			ctx.moveTo(0, y * cellSize + 0.5);
			ctx.lineTo(grid.cols * cellSize, y * cellSize + 0.5);
		}
		ctx.stroke();
	}

	cellAtPoint(px, py) {
		return {
			x: Math.floor(px / this.cellSize),
			y: Math.floor(py / this.cellSize),
		};
	}
}
