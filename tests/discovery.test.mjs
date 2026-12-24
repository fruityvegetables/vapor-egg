import assert from 'node:assert/strict'
import test from 'node:test'
import { nextHint, readProgress, revealTimes } from '../src/discovery.ts'
import { projects } from '../src/projects.ts'

test('each unique project gets a hint in the first 45 active seconds', () => {
  assert.equal(new Set(projects.map(p => p.repo)).size, 12)
  assert.equal(revealTimes.length, projects.length)
  assert.equal(revealTimes[0], 8)
  assert.ok(revealTimes.at(-1) <= 45)
  let previous = 8
  for (let i = 1; i < revealTimes.length; i++) {
    const interval = revealTimes[i] - revealTimes[i-1]
    assert.ok(interval > 0 && interval <= previous)
    previous = interval
  }
})

test('a clue never repeats or lights up an egg found ahead of schedule', () => {
  const found = [1, 2, 4]
  const shown = [0]
  assert.equal(nextHint(found, shown, 5), 3)
  assert.equal(nextHint(found, [...shown, 3], 5), -1)
})

test('saved discoveries survive reordering and ignore unknown or duplicate entries', () => {
  assert.deepEqual(readProgress(['b', 'a'], '["a","retired","a"]'), [1])
  assert.deepEqual(readProgress(['b', 'a'], null), [])
  assert.deepEqual(readProgress(['b', 'a'], '{}'), [])
})
