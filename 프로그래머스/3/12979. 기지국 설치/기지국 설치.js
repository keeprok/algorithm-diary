function solution(n, stations, w) {
  const cover = 2 * w + 1; // 새 기지국 하나가 덮는 아파트 수
  let answer = 0;
  let start = 1; // 아직 전파가 안 닿는 구간의 시작

  for (const s of stations) {
    const gap = s - w - start; // [start, s-w-1] 구간 길이
    if (gap > 0) answer += Math.ceil(gap / cover);
    start = s + w + 1;
  }
  if (start <= n) answer += Math.ceil((n - start + 1) / cover);

  return answer;
}
// 1. n≤2억이라 아파트를 배열로 만들면 안 됨. 기존 기지국 사이 빈 구간만 계산 O(stations)
// 2. 빈 구간 길이 L에 필요한 기지국 = ceil(L / (2w+1)). 왼쪽부터 꽉 채워 놓는 그리디
// 3. 마지막 기지국 뒤에서 n까지 남은 구간도 같은 식으로 더함
