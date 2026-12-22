// 計分規則照紙本表格。瀏覽器與 test.js 共用。
const GOD = ['晨興享受', '個人禱告', '一年讀經一遍進度', '天天追求生命讀經進度'];
const PEOPLE = [
  // key, 標題, 說明, 每人分數, 上限, 格數
  ['partner', '活力伴交通禱告', '每次至少交通5分鐘、禱告10分鐘，1次3分，最多12分', 3, 12, 6],
  ['gospel', '福音傳講', '1人1分，最多10分', 1, 10, 12],
  ['home', '家聚會', '陪晨興、讀牧養材料、晚禱等，1人3分，最多12分', 3, 12, 6],
];
const MEET = [
  ['lord', '主日聚會'], ['invite', '邀約人'], ['script', '申言稿'], ['prophesy', '主日申言'],
  ['prayer', '禱告聚會'], ['group', '讀經排'], ['sat', '週六集中聚集'],
];

function score(d = {}) {
  const god = GOD.map((_, i) => 2 * (d.god?.[i] || []).filter(Boolean).length);
  const people = PEOPLE.map(([k, , , pts, max]) =>
    Math.min(max, pts * (d[k] || []).filter((p) => p?.name?.trim()).length));
  const meet = MEET.reduce((n, [k]) => n + (d.meet?.[k] ? 5 : 0), 0);
  const study = (d.study || []).reduce((n, h) => n + (Number(h) || 0), 0);
  const total = [...god, ...people, meet].reduce((a, b) => a + b, 0);
  return { god, people, meet, study, total };
}

if (typeof module !== 'undefined') module.exports = { GOD, PEOPLE, MEET, score };
