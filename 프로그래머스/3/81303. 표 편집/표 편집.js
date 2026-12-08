function solution(n, k, cmd) {
  const prev = Array.from({ length: n }, (_, i) => i - 1);
  const next = Array.from({ length: n }, (_, i) => i + 1);
  next[n - 1] = -1;
  const stack = [];
  let cur = k;

  for (const line of cmd) {
    const op = line[0];
    if (op === 'U') {
      let x = +line.slice(2);
      while (x--) cur = prev[cur];
    } else if (op === 'D') {
      let x = +line.slice(2);
      while (x--) cur = next[cur];
    } else if (op === 'C') {
      stack.push(cur);
      const p = prev[cur];
      const nx = next[cur];
      if (p !== -1) next[p] = nx;
      if (nx !== -1) prev[nx] = p;
      cur = nx === -1 ? p : nx;
    } else {
      const r = stack.pop();
      const p = prev[r];
      const nx = next[r];
      if (p !== -1) next[p] = r;
      if (nx !== -1) prev[nx] = r;
    }
  }

  const out = Array(n).fill('O');
  for (const i of stack) out[i] = 'X';
  return out.join('');
}
// 1. n≤1e6, cmd≤2e5 → 배열 splice는 TLE. prev/next 연결리스트 O(명령)
// 2. C는 양옆만 끊고 자기 prev/next는 남겨 둠. Z(스택)로 그대로 복구
// 3. 삭제는 LIFO라 복구 순서가 맞음. 남은 스택이 X
