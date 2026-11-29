function solution(stones, k) {
  let lo = 1;
  let hi = 200000000;
  let answer = 0;

  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    let skip = 0;
    let ok = true;
    for (const s of stones) {
      if (s < mid) {
        skip++;
        if (skip >= k) {
          ok = false;
          break;
        }
      } else {
        skip = 0;
      }
    }
    if (ok) {
      answer = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }

  return answer;
}
// 1. n≤2e5, 값≤2e8 → 인원수를 이분 탐색. 직접 시뮬레이션은 TLE
// 2. mid명이 건널 수 있나 = 연속 k개가 mid 미만인지. 미만이면 그 돌은 이미 0
// 3. 가능하면 인원을 늘리고, 불가능하면 줄여서 최대 인원을 구함
