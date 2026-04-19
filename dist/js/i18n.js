// i18n.js — Korean string constants for A* Quest Tutorial
// All UI text is here; main.js + index.html reference these keys.

export const KO = {
	hero: {
		eyebrow: "알고리즘 튜토리얼",
		title: "A* Quest",
		subtitle: "매일 쓰는 길찾기 — 어떻게 가장 빠른 길을 찾을까?",
		cta: "학습 시작하기",
	},

	intro: {
		label: "§1  왜 A*인가?",
		heading: "매일 10억 명이 사용하는 수학",
		body: "스마트폰으로 길을 검색할 때, 게임 속 NPC가 장애물을 피해 달려올 때 — 그 뒤에는 같은 알고리즘 가족이 있습니다.",
		cardMaps: {
			eyebrow: "Google Maps",
			title: '"10억 명의 길찾기"',
			body: "Google Maps는 매월 10억 명 이상이 사용합니다. 교차로 수백만 개를 연결하는 그래프에서 최단 경로를 실시간으로 찾는 핵심에 A*계열 알고리즘이 있습니다.",
		},
		cardGame: {
			eyebrow: "게임 NPC · Tanktics (1982)",
			title: '"U자 호수를 돌아라"',
			body: "Chris Crawford의 전쟁 게임 Tanktics에서 탱크 NPC는 U자 모양 호수를 만났을 때 그것을 돌아가는 길을 찾아야 했습니다. 이 문제를 풀기 위해 A*가 게임에 처음 도입되었습니다.",
		},
		closing: "그 뒤에 같은 알고리즘 가족이 있습니다.",
	},

	graph: {
		label: "§2  그래프란?",
		heading: "A*는 그래프만 봅니다",
		quote: '"A* doesn\'t see anything else. It only sees the graph."',
		quoteSource: "— Red Blob Games",
		body: "교차로를 노드(점), 도로를 엣지(선)로 추상화하면 현실의 지도가 그래프가 됩니다. A*는 이 그래프 위에서 시작 노드부터 목표 노드까지의 최적 경로를 탐색합니다.",
	},

	bfs: {
		label: "§3  순진한 탐색",
		heading: "BFS: 모든 방향으로 균일하게",
		body: "BFS(너비 우선 탐색)는 시작 셀에서 파문처럼 사방으로 퍼집니다. 비용을 고려하지 않기 때문에 균일하지만, 탐색 범위가 넓어집니다.",
	},

	dijkstra: {
		label: "§4  비용의 도입",
		heading: "Dijkstra: 비용을 반영하면",
		body: "도로마다 통행 비용이 다릅니다. Dijkstra는 누적 비용 g(n)을 기준으로 탐색해 진짜 최단 경로를 찾습니다. 하지만 목표 방향을 모르기 때문에 여전히 사방을 고르게 탐색합니다.",
	},

	greedy: {
		label: "§5  휴리스틱",
		heading: "Greedy: 목표만 바라보기",
		body: "휴리스틱 h(n)은 현재 위치에서 목표까지의 추정 거리입니다. Greedy는 h(n)만 보기 때문에 장애물이 없을 때는 빠르지만, 벽을 만나면 잘못된 경로로 빠질 수 있습니다.",
	},

	formula: {
		label: "§6  A*의 직관",
		heading: "Dijkstra의 정확성 + Greedy의 방향성",
		equation: "f(n) = g(n) + h(n)",
		caption: "과거 비용 + 미래 추정 = 총 기대 비용",
		termG: { symbol: "g(n)", label: "출발점에서 현재까지 실제 비용" },
		termH: { symbol: "h(n)", label: "현재에서 목표까지 추정 비용" },
		termF: { symbol: "f(n)", label: "총 기대 비용 (탐색 우선순위)" },
	},

	playground: {
		label: "§7  놀이터",
		heading: "직접 실험해 보세요",
		panelTitle: "설정",
		algoLabel: "알고리즘",
		heuristicLabel: "휴리스틱",
		diagonalLabel: "대각선 허용",
		speedLabel: "속도",
		btnStart: "재생",
		btnPause: "일시정지",
		btnReset: "초기화",
		btnClear: "벽 지우기",
		statsExplored: "탐색 노드",
		statsPath: "경로 길이",
		hint: "셀을 클릭/드래그하여 벽을 그리세요. 시작(초록)과 목표(빨강)를 드래그하여 이동할 수 있습니다.",
		noPath: "경로를 찾을 수 없어요",
	},

	comparison: {
		label: "§8  휴리스틱 비교",
		heading: "Manhattan · Euclidean · Chebyshev",
		body: "같은 격자, 같은 출발·목표에서 휴리스틱만 바꿔 보세요. 탐색하는 노드 수가 달라집니다.",
		manhattan: "Manhattan",
		euclidean: "Euclidean",
		chebyshev: "Chebyshev",
	},

	limits: {
		label: "§9  한계와 변형",
		heading: "실제 세계는 더 복잡합니다",
		body: "교통 정체는 엣지 가중치를 실시간으로 바꿉니다. Waze 같은 앱은 A*를 재실행하거나 D* Lite 같은 동적 알고리즘을 사용합니다.",
		hpa: "HPA*(계층적 A*)는 수백만 타일 지도를 클러스터로 나누어 탐색 공간을 줄입니다.",
		memory:
			"메모리 한계가 있다면 SMA*나 IDA*처럼 공간 효율적인 변형을 선택할 수 있습니다.",
	},

	summary: {
		label: "§10  정리",
		heading: "5줄 요약",
		points: [
			"f(n) = g(n) + h(n) — 과거 비용과 미래 추정의 합산.",
			"허용 가능한(admissible) 휴리스틱이면 A*는 최적 경로를 보장합니다.",
			"BFS → Dijkstra → Greedy → A* 순으로 발전했습니다.",
			"Manhattan은 4방향, Euclidean은 실거리, Chebyshev는 8방향에 적합합니다.",
			"실제 앱은 A*를 확장하거나 조합해 더 큰 문제를 풉니다.",
		],
		readMore: "더 읽을거리",
		links: [
			{
				label: "Red Blob Games — A* Introduction",
				href: "https://www.redblobgames.com/pathfinding/a-star/introduction.html",
			},
			{
				label: "Wikipedia — A* search algorithm",
				href: "https://en.wikipedia.org/wiki/A*_search_algorithm",
			},
			{
				label: "PathFinding.js — Interactive Demo",
				href: "https://qiao.github.io/PathFinding.js/visual/",
			},
		],
	},

	footer: {
		license: "MIT License",
		sources: "출처: Red Blob Games, Wikipedia, Google Maps",
		copy: "© 2025 A* Quest. 학습 목적 오픈소스 프로젝트.",
	},
};
