# A* Quest — 대중 앱 사례로 배우는 A* 알고리즘

## 개요

A* 알고리즘은 최단 경로를 찾는 가장 효율적인 방법 중 하나입니다. Google Maps에서 경로 탐색할 때, 게임 NPC가 장애물을 피해 움직일 때, 또는 로봇이 목표 지점에 도달할 때 A*이 작동합니다. 이 프로젝트는 f=g+h라는 핵심 공식부터 시작해 네 가지 경로 탐색 알고리즘을 비교하고, 휴리스틱 함수 선택의 중요성을 이해한 뒤, 실제 앱 사례에 A*을 적용하는 방법까지 배웁니다.

## 학습 목표

- f(n) = g(n) + h(n) 공식 이해하기 — 비용과 추정의 균형
- BFS, Dijkstra, Greedy Best-First, A* 네 가지 알고리즘 비교 분석
- 휴리스틱 함수 선택이 성능에 미치는 영향 실험하기
- Google Maps와 게임 NPC 경로 탐색 사례 연구하기

## 주요 사례

### Google Maps
Google Maps는 A* 알고리즘과 실시간 교통 데이터를 결합하여 최단 시간 경로를 제시합니다. 휴리스틱으로는 목표 지점까지의 직선 거리(유클리드 거리)를 사용하며, 실제 도로 네트워크에서의 비용을 동적으로 업데이트합니다.

### 게임 NPC 경로 탐색
게임 엔진에서 NPC는 플레이어를 피해 이동하거나 목표 지점에 도달해야 합니다. A* 알고리즘은 게임의 프레임 속도를 유지하면서도 현실적인 경로를 계산합니다. 휴리스틱은 맨해튼 거리(Manhattan distance) 또는 체비셰프 거리(Chebyshev distance)를 주로 사용합니다.

## 실행 방법

### 웹 인터페이스 실행

```bash
npx serve src
```

또는 Python http.server 사용:

```bash
python -m http.server --directory src 8000
```

그 후 브라우저에서 `http://localhost:8000` (또는 `http://localhost:3000`)을 열어 대화형 시뮬레이션을 시작하세요.

## 개발 스크립트

```bash
npm test                           # vitest로 단위 테스트 실행
npx playwright test                # E2E 브라우저 테스트
npx biome check .                  # 코드 스타일 및 린트 검사
npx stylelint src/css/**/*.css     # CSS 린트 검사
```

## 디렉토리 구조

```
a/
├── src/
│   ├── js/                # 알고리즘 구현 및 유틸리티
│   │   ├── astar.js
│   │   ├── bfs.js
│   │   ├── dijkstra.js
│   │   ├── greedy.js
│   │   └── heuristics.js
│   ├── css/               # 스타일시트
│   │   ├── style.css
│   │   └── visualization.css
│   ├── index.html         # 메인 페이지
│   ├── grid.html          # 그리드 기반 시뮬레이션
│   └── comparison.html    # 알고리즘 비교 페이지
├── tests/
│   ├── astar.test.js
│   ├── heuristics.test.js
│   └── grid.test.js
├── vitest.config.js       # Vitest 설정
├── README.md              # 이 파일
└── package.json           # 의존성 관리
```

## 학습 순서

### § 0: A* 알고리즘의 핵심 — f(n) = g(n) + h(n)

시작점에서 특정 노드까지의 실제 비용 g(n), 그 노드에서 목표점까지의 추정 비용 h(n)을 더해 총 비용 f(n)을 계산합니다. 이 두 정보의 균형이 A*의 효율성을 결정합니다.

### § 1: BFS (너비 우선 탐색)

모든 노드를 같은 거리순으로 탐색합니다. 단순하지만 휴리스틱을 사용하지 않아 비효율적입니다.

### § 2: Dijkstra 알고리즘

가중 그래프에서 최단 경로를 찾습니다. BFS와 달리 간선 가중치를 고려하지만, 휴리스틱 정보를 활용하지 않습니다.

### § 3: Greedy Best-First Search

목표점까지의 추정 거리 h(n)만 사용하여 탐색합니다. 빠르지만 항상 최적 경로를 보장하지 않습니다.

### § 4: A* 알고리즘

f(n) = g(n) + h(n)을 사용하여 실제 비용과 추정 비용을 모두 고려합니다. 휴리스틱이 허용된(admissible) 경우 최단 경로를 보장합니다.

### § 5~10: 다양한 휴리스틱 함수와 실제 사례 적용

맨해튼 거리, 유클리드 거리, 체비셰프 거리 등 여러 휴리스틱을 비교하고, 게임과 지도 앱에서 어떻게 사용되는지 분석합니다.

## 참고 자료

- **Red Blob Games — A* Pathfinding for Beginners**
  https://www.redblobgames.com/pathfinding/a-star/introduction.html

- **Wikipedia — A* Search Algorithm**
  https://en.wikipedia.org/wiki/A*_search_algorithm

- **PathFinding.js — 자바스크립트 경로 탐색 라이브러리**
  https://github.com/qiao/PathFinding.js

- **Google Maps Platform — Directions API**
  https://developers.google.com/maps/documentation/directions

## 라이선스

MIT
