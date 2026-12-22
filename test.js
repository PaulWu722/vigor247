// node test.js
const assert = require('assert');
const { score, GOD, MEET } = require('./score.js');

assert.strictEqual(score().total, 0);
const names = (n) => Array.from({ length: n }, () => ({ name: 'A' }));
const full = {
  god: GOD.map(() => Array(7).fill(true)),
  partner: names(6), gospel: names(12), home: names(6),
  meet: Object.fromEntries(MEET.map(([k]) => [k, true])),
  study: ['2', '1.5', ''],
};
const s = score(full);
assert.deepStrictEqual(s.god, [14, 14, 14, 14]);
assert.deepStrictEqual(s.people, [12, 10, 12]); // 各有上限
assert.strictEqual(s.meet, 35);
assert.strictEqual(s.total, 125);
assert.strictEqual(s.study, 3.5);
assert.strictEqual(score({ gospel: [{ name: '  ' }] }).total, 0); // 空白名字不計分
console.log('ok');
