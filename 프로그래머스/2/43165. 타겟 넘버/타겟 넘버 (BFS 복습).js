function solution(numbers, target) {
  let level = [0];

  for (const num of numbers) {
    const next = [];
    for (const sum of level) {
      next.push(sum + num);
      next.push(sum - num);
    }
    level = next;
  }

  return level.filter((sum) => sum === target).length;
}
// 1. DFS 풀이와 같은 2^N 트리를 재귀 대신 BFS(층별)로 펼침. N≤20 → 약 100만 개
// 2. level = 지금까지 숫자로 만들 수 있는 모든 합. 숫자 하나마다 +, - 두 갈래로 다음 층
// 3. 마지막 층에서 target과 같은 합의 개수가 답. 재귀 깊이 걱정이 없고 층 구조가 눈에 보임
