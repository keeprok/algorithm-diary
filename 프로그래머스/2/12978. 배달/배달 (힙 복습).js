function solution(N, road, K) {
  const graph = Array.from({ length: N + 1 }, () => []);
  for (const [a, b, c] of road) {
    graph[a].push([b, c]);
    graph[b].push([a, c]);
  }

  const heap = [];
  const push = (item) => {
    heap.push(item);
    let i = heap.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let i = 0;
      while (true) {
        const l = i * 2 + 1;
        const r = l + 1;
        let s = i;
        if (l < heap.length && heap[l][0] < heap[s][0]) s = l;
        if (r < heap.length && heap[r][0] < heap[s][0]) s = r;
        if (s === i) break;
        [heap[i], heap[s]] = [heap[s], heap[i]];
        i = s;
      }
    }
    return top;
  };

  const dist = Array(N + 1).fill(Infinity);
  dist[1] = 0;
  push([0, 1]);

  while (heap.length) {
    const [d, u] = pop();
    if (d > dist[u]) continue;
    for (const [v, w] of graph[u]) {
      if (d + w < dist[v]) {
        dist[v] = d + w;
        push([dist[v], v]);
      }
    }
  }

  return dist.filter((d) => d <= K).length;
}
// 1. 가중치가 있는 최단거리라 BFS가 아니라 다익스트라. 기존 풀이는 매번 sort라 O(E·E log E)
// 2. 최소힙으로 바꾸면 O(E log E). N≤50이라 sort도 통과하지만, 실전 크기에선 힙이 필수
// 3. 힙에서 꺼낸 d가 dist[u]보다 크면 이미 더 짧은 길로 처리된 낡은 항목이라 skip
