export const Heuristics = {
	// Manhattan: 체스 룩이 이동하는 거리
	manhattan: (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y),

	// Euclidean: 직선 거리
	euclidean: (a, b) => Math.hypot(a.x - b.x, a.y - b.y),

	// Chebyshev: 체스 킹이 이동하는 거리
	chebyshev: (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y)),

	// Octile: 대각선 포함 최적화 휴리스틱
	octile: (a, b) => {
		const dx = Math.abs(a.x - b.x),
			dy = Math.abs(a.y - b.y);
		return dx + dy + (Math.SQRT2 - 2) * Math.min(dx, dy);
	},

	// Zero: Dijkstra 알고리즘 (휴리스틱 없음)
	zero: () => 0,
};
