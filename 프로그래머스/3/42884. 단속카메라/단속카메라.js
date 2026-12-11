function solution(routes) {
  routes.sort((a, b) => a[1] - b[1]);

  let count = 0;
  let camera = -Infinity;
  for (const [start, end] of routes) {
    if (start <= camera) continue; // 이미 놓은 카메라를 지나는 차
    camera = end;
    count++;
  }

  return count;
}
// 1. 차량≤1e4 → 나간 지점 기준 정렬 후 한 번 훑는 그리디 O(N log N)
// 2. 카메라는 아직 안 찍힌 차 중 가장 먼저 나가는 지점에 둠. 그 차를 찍으면서 최대한 뒤에 둬야 다른 차도 많이 걸림
// 3. 진입 지점이 카메라 위치 이하면 이미 찍힘. 아니면 그 차의 나간 지점에 새 카메라
