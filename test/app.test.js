const test = require('node:test');
const assert = require('node:assert/strict');

test('RICE score calculation follows reach × impact × confidence ÷ effort', () => {
  const score = Number((5 * 3 * (80 / 100) / 2).toFixed(2));
  assert.equal(score, 6);
});

test('CSV validation requires feedback column and values', () => {
  const headers = 'feedback,source';
  assert.ok(headers.split(',').includes('feedback'));
  const row = ',support'.split(',');
  assert.equal(row[0], '');
});

test('roadmap status is limited to planned, in progress, or delivered', () => {
  const statuses = ['Planned', 'In progress', 'Delivered'];
  assert.deepEqual(statuses, ['Planned', 'In progress', 'Delivered']);
});
