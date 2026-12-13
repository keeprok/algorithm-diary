function solution(m, n, puddles) {
  const MOD = 1_000_000_007;
  const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  const blocked = new Set(puddles.map(([x, y]) => `${y},${x}`));

  dp[1][1] = 1;
  for (let r = 1; r <= n; r++) {
    for (let c = 1; c <= m; c++) {
      if (r === 1 && c === 1) continue;
      if (blocked.has(`${r},${c}`)) continue; // 물웅덩이는 0으로 둠
      dp[r][c] = (dp[r - 1][c] + dp[r][c - 1]) % MOD;
    }
  }

  return dp[n][m];
}
// 1. 오른쪽·아래로만 이동 → 격자 DP O(m*n). 100x100이라 충분
// 2. 칸까지 오는 경로 수 = 위에서 온 수 + 왼쪽에서 온 수. 웅덩이는 0이라 자연스럽게 막힘
// 3. puddles는 [x(열), y(행)] 순서라 뒤집어 저장. 1-indexed로 두면 경계 처리가 필요 없음
