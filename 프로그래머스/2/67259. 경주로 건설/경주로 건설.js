function solution(board) {
  const n = board.length;
  const INF = 1e9;
  const cost = Array.from({ length: n }, () =>
    Array.from({ length: n }, () => Array(4).fill(INF))
  );
  const dr = [0, 1, 0, -1];
  const dc = [1, 0, -1, 0];
  const q = [[0, 0, -1, 0]]; // r, c, 이전방향, 비용
  let head = 0;

  while (head < q.length) {
    const [r, c, dir, cur] = q[head++];
    if (r === n - 1 && c === n - 1) continue;

    for (let nd = 0; nd < 4; nd++) {
      const nr = r + dr[nd];
      const nc = c + dc[nd];
      if (nr < 0 || nc < 0 || nr >= n || nc >= n || board[nr][nc]) continue;
      const add = dir === -1 || dir === nd ? 100 : 600; // 직선 100, 코너 500+100
      const nxt = cur + add;
      if (cost[nr][nc][nd] <= nxt) continue;
      cost[nr][nc][nd] = nxt;
      q.push([nr, nc, nd, nxt]);
    }
  }

  return Math.min(...cost[n - 1][n - 1]);
}
// 1. n≤25라 (r,c,방향) 상태 BFS. 같은 칸이어도 들어온 방향에 따라 코너 비용이 다름
// 2. 직선 100, 꺾이면 600. 시작은 방향이 없어서 첫 이동은 전부 직선
// 3. 더 싼 비용으로 같은 상태면 재방문. 도착 4방향 중 최솟값이 답
