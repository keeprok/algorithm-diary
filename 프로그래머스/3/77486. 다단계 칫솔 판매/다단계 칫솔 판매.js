function solution(enroll, referral, seller, amount) {
  const idx = new Map();
  enroll.forEach((name, i) => idx.set(name, i));
  const parent = referral.map((p) => (p === '-' ? -1 : idx.get(p)));
  const profit = Array(enroll.length).fill(0);

  for (let i = 0; i < seller.length; i++) {
    let cur = idx.get(seller[i]);
    let money = amount[i] * 100;
    while (cur !== -1 && money > 0) {
      const give = Math.floor(money / 10);
      profit[cur] += money - give;
      money = give;
      cur = parent[cur];
    }
  }

  return profit;
}
// 1. 사람≤1e4, 판매≤1e5, 트리는 부모만 있으면 됨 → Map으로 이름→인덱스
// 2. 이익의 10%(버림)만 부모에게. 1원 미만이면 전달 중단
// 3. 루트('-')는 -1. 위로 타고 가며 각자 남은 90%를 누적
