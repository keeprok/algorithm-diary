function solution(n, works) {
  const max = Math.max(...works);
  const cnt = Array(max + 1).fill(0);
  for (const w of works) cnt[w]++;

  let top = max;
  while (n > 0 && top > 0) {
    const take = Math.min(n, cnt[top]); // 지금 가장 큰 일들을 1씩 줄임
    cnt[top] -= take;
    cnt[top - 1] += take;
    n -= take;
    if (cnt[top] === 0) top--;
  }

  let answer = 0;
  for (let v = 1; v <= top; v++) answer += cnt[v] * v * v;
  return answer;
}
// 1. 제곱의 합은 큰 값이 클수록 커짐 → 항상 남은 일 중 가장 큰 것을 1 줄이는 그리디
// 2. n≤1e6이라 1씩 힙으로 빼도 되지만, 작업량≤5e4라 값별 개수(cnt)로 묶어서 한 번에 줄임
// 3. 가장 큰 값 묶음을 한 단계 아래로 내리고, 다 내려가면 top을 줄임. 남은 칸의 v²을 합산
