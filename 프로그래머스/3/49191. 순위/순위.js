function solution(n, results) {
  const win = Array.from({ length: n + 1 }, () => Array(n + 1).fill(false));
  for (const [a, b] of results) win[a][b] = true;

  for (let k = 1; k <= n; k++) {
    for (let i = 1; i <= n; i++) {
      for (let j = 1; j <= n; j++) {
        if (win[i][k] && win[k][j]) win[i][j] = true;
      }
    }
  }

  let answer = 0;
  for (let i = 1; i <= n; i++) {
    let known = 0;
    for (let j = 1; j <= n; j++) {
      if (i !== j && (win[i][j] || win[j][i])) known++;
    }
    if (known === n - 1) answer++;
  }
  return answer;
}
// 1. n≤100 → 플로이드 O(N³)으로 승패 관계를 전부 닫음
// 2. i가 k를 이기고 k가 j를 이기면 i가 j를 이김 (전이)
// 3. 나머지 n-1명과 승패가 모두 정해진 선수만 순위가 확정
