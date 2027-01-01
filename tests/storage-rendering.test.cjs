'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const html = fs.readFileSync(path.join(__dirname, '..', 'odak-istasyonu-pomodoro.html'), 'utf8');

test('saved task content is rendered as text, not HTML', () => {
  assert.doesNotMatch(html, /\.innerHTML\s*=/);
  assert.match(html, /label\.textContent\s*=/);
  assert.match(html, /row\.append\(label, removeButton\)/);
  assert.match(html, /typeof task\.text === "string"/);
});

test('invalid local storage values fall back safely', () => {
  assert.match(html, /try\s*\{\s*const storedStats = JSON\.parse/);
  assert.match(html, /catch\s*\{\s*stats = \{ sessions: 0, minutes: 0 \}/);
  assert.match(html, /catch\s*\{\s*tasks = defaultTasks/);
});
