function solution(n, costs) {
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));

  costs.sort((a, b) => a[2] - b[2]);

  let total = 0;
  let used = 0;
  for (const [a, b, cost] of costs) {
    const ra = find(a);
    const rb = find(b);
    if (ra === rb) continue; // 이미 연결된 섬끼리 다리를 놓으면 사이클
    parent[ra] = rb;
    total += cost;
    if (++used === n - 1) break;
  }

  return total;
}
// 1. 모든 섬을 최소 비용으로 잇기 = 최소 신장 트리(MST). n≤100이라 크루스칼 O(E log E)
// 2. 싼 다리부터 놓되, 이미 같은 덩어리인 두 섬은 건너뜀. 같은 덩어리 판별은 유니온 파인드
// 3. 섬 n개를 잇는 다리는 정확히 n-1개라 그만큼 놓으면 종료
