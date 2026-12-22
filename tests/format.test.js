const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const { cr, tT, monthLabel } = require('../js/format.js');

test('currency switches units at a thousand, a lakh and a crore', () => {
  assert.equal(cr(0), '₹0');
  assert.equal(cr(999), '₹999');
  assert.equal(cr(1000), '₹1.0K');
  assert.equal(cr(99999), '₹100.0K');
  assert.equal(cr(100000), '₹1.00 L');
  assert.equal(cr(9999999), '₹100.00 L');
  assert.equal(cr(10000000), '₹1.00 Cr');
});

test('currency chooses units by magnitude and retains the sign', () => {
  assert.equal(cr(-42.6), '₹-43');
  assert.equal(cr(-1500), '₹-1.5K');
  assert.equal(cr(-125000), '₹-1.25 L');
  assert.equal(cr(-12500000), '₹-1.25 Cr');
});

test('tonnage rounds to whole tonnes and uses Indian digit grouping', () => {
  assert.equal(tT(0), '0 T');
  assert.equal(tT(123456.49), '1,23,456 T');
  assert.equal(tT(123456.5), '1,23,457 T');
});

test('monthly chart labels shorten the year and preserve the month', () => {
  assert.equal(monthLabel('2025-12'), '25-12');
  assert.equal(monthLabel('2026-01'), '26-01');
});

test('the dashboard loads the classic formatting script before the app', () => {
  const html = readFileSync(join(__dirname, '../index.html'), 'utf8');
  const scripts = Array.from(html.matchAll(/<script\s+src=["']([^"']+)["']/g), m => m[1]);
  const index = scripts.indexOf('js/format.js');
  assert.ok(index >= 0 && index < scripts.indexOf('js/app.js'));

  const browser = {};
  runInNewContext(readFileSync(join(__dirname, '../js/format.js'), 'utf8'), browser);
  const format = browser.DashboardFormat;
  assert.equal(format.cr(100000), '₹1.00 L');
  assert.equal(format.tT(1.5), '2 T');
  assert.equal(format.monthLabel('2026-01'), '26-01');
});
