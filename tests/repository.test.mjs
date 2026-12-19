import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8')

test('standalone plugin docs point at this repository and expose no local paths', () => {
  const files = [
    'README.md',
    'package.json',
    'cordis.patch.yml',
    'index.js',
    'client.js',
    'lib/fold.js',
    'icon.svg',
    'locale/en.json',
    'locale/zh.json',
  ]
  for (const file of files) {
    const text = read(file)
    assert.doesNotMatch(text, /dsh-local-extensions|VIBECODING|qrdeng/i, `${file}: stale monorepo/personal reference`)
    assert.doesNotMatch(text, /(^|[^A-Za-z])[A-Za-z]:\\/, `${file}: absolute Windows path`)
  }
  assert.match(read('README.md'), /https:\/\/github\.com\/Icms99\/dsh-loaded-skills/)
})

test('repository is the installable plugin root with no nested release or work trees', () => {
  const entries = fs.readdirSync(root)
  assert.ok(entries.includes('package.json'))
  assert.ok(entries.includes('cordis.patch.yml'))
  assert.ok(entries.includes('client.js'))
  assert.ok(!entries.includes('plugins'))
  assert.ok(!entries.includes('work'))
  assert.ok(!entries.includes('release'))
  assert.ok(!entries.includes('PROGRESS.md'))
  assert.ok(!entries.includes('node_modules'))
})
