function solution(s) {
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      l--;
      r++;
    }
    return r - l - 1; // 마지막으로 맞았던 구간 길이
  };

  let answer = 1;
  for (let i = 0; i < s.length; i++) {
    answer = Math.max(answer, expand(i, i), expand(i, i + 1));
  }
  return answer;
}
// 1. 길이≤2500 → 모든 부분 문자열 검사 O(N³)은 위험, 중심 확장 O(N²)이면 약 600만
// 2. 팰린드롬은 가운데에서 양쪽으로 같은 글자가 이어짐 → 각 위치를 중심으로 펼쳐 봄
// 3. 홀수 길이(중심 1글자, i,i)와 짝수 길이(중심 2글자, i,i+1)를 둘 다 확인
