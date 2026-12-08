function solution(board, skill) {
  const n = board.length;
  const m = board[0].length;
  const d = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));

  for (const [type, r1, c1, r2, c2, degree] of skill) {
    const v = type === 1 ? -degree : degree;
    d[r1][c1] += v;
    d[r1][c2 + 1] -= v;
    d[r2 + 1][c1] -= v;
    d[r2 + 1][c2 + 1] += v;
  }

  for (let i = 0; i < n; i++) {
    for (let j = 1; j < m; j++) d[i][j] += d[i][j - 1];
  }
  for (let j = 0; j < m; j++) {
    for (let i = 1; i < n; i++) d[i][j] += d[i - 1][j];
  }

  let answer = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      if (board[i][j] + d[i][j] > 0) answer++;
    }
  }
  return answer;
}
// 1. n,m≤1000, skill≤25만 → 칸마다 직접 깎으면 TLE. 2차원 누적합(차분 배열)
// 2. 직사각형 네 꼭짓점만 ±degree. 가로 누적 후 세로 누적이 실제 변화량
// 3. board + 변화량 > 0인 칸 개수가 파괴되지 않은 건물
