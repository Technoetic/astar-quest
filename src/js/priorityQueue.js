export class PriorityQueue {
	constructor() {
		this.heap = []; // { item, priority } 객체 배열
	}

	size() {
		return this.heap.length;
	}

	isEmpty() {
		return this.heap.length === 0;
	}

	// 요소 추가 후 상향 힙화
	push(item, priority) {
		this.heap.push({ item, priority });
		this._siftUp(this.heap.length - 1);
	}

	// 최소값 제거, 없으면 null 반환
	pop() {
		if (this.heap.length === 0) return null;
		const top = this.heap[0];
		const last = this.heap.pop();
		if (this.heap.length > 0) {
			this.heap[0] = last;
			this._siftDown(0);
		}
		return top.item;
	}

	// 최소값만 반환 (제거 없음)
	peek() {
		return this.heap[0]?.item ?? null;
	}

	// 인덱스 i에서 부모와 비교하며 상향 정렬
	_siftUp(i) {
		while (i > 0) {
			const p = (i - 1) >> 1;
			if (this.heap[p].priority <= this.heap[i].priority) break;
			[this.heap[p], this.heap[i]] = [this.heap[i], this.heap[p]];
			i = p;
		}
	}

	// 인덱스 i에서 자식과 비교하며 하향 정렬
	_siftDown(i) {
		const n = this.heap.length;
		while (true) {
			const l = i * 2 + 1,
				r = i * 2 + 2;
			let s = i;
			if (l < n && this.heap[l].priority < this.heap[s].priority) s = l;
			if (r < n && this.heap[r].priority < this.heap[s].priority) s = r;
			if (s === i) break;
			[this.heap[s], this.heap[i]] = [this.heap[i], this.heap[s]];
			i = s;
		}
	}
}
