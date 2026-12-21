import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = new URL('../', import.meta.url)
const read = (path) => readFileSync(new URL(path, root), 'utf8')

let captured
globalThis.window = {
  __ModuleLoader__: {
    load(definition) {
      captured = definition
    },
  },
}

await import(new URL('../client.js?test=' + Date.now(), import.meta.url).href)
assert.ok(captured, 'client module registered with the module loader')
assert.equal(captured.id, '@local/dsh-skin-studio')

const mockReact = {
  createElement() {},
  useSyncExternalStore() {},
  useState() {},
  useEffect() {},
  useRef() {},
  useId() {},
}
const plugin = captured.factory((name) => {
  assert.equal(name, 'react', 'the client bundle only requires the React runtime')
  return mockReact
})
const testApi = plugin.__test
assert.equal(typeof plugin.apply, 'function')
assert.deepEqual(plugin.inject, ['slots', 'locale', 'theme'])

const manifest = JSON.parse(read('package.json'))
assert.equal(manifest.name, '@local/dsh-skin-studio')
assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml')
assert.equal(manifest.dsh.client.platform, 'web')
assert.ok(manifest.engines.dsh.includes('0.3.0-rc.2'))

for (const [key, target] of Object.entries(manifest.exports)) {
  if (key.includes('*')) {
    assert.ok(read('locale/en.json').length > 0)
  } else {
    assert.ok(existsSync(new URL(target, root)), `export ${key} points to ${target}`)
  }
}
assert.equal(manifest.exports['.'], './index.js')
assert.equal(manifest.exports['./client'], './client.js')
assert.ok(manifest.files.includes('client.js'))
assert.ok(manifest.files.includes('index.js'))
assert.ok(manifest.files.includes('locale/*.json'))
assert.ok(manifest.files.includes('icon.svg'))
assert.ok(manifest.files.includes('lib/assets'))
assert.equal(manifest.exports['./assets/*'], './lib/assets/*')

const demoFiles = [
  'demo-meadow-8d688e771dcf.jpg',
  'demo-treehouse-873690f12c49.jpg',
]
for (const file of demoFiles) {
  const bytes = readFileSync(new URL(`../lib/assets/demo/${file}`, import.meta.url))
  assert.equal(bytes[0], 0xff)
  assert.equal(bytes[1], 0xd8)
  const revision = createHash('sha1').update(bytes).digest('hex').slice(0, 12)
  assert.ok(file.includes(`-${revision}.jpg`), `${file} keeps its content revision`)
  assert.ok(read('client.js').includes(file), `client.js references ${file}`)
}
for (const retired of [
  'demo-cat-fish-5194a5a82f01.jpg',
  'demo-cat-duck-b4e18efbe03b.jpg',
  'demo-cat-sidebar-a7f4188574a6.jpg',
]) {
  assert.equal(existsSync(new URL(`../lib/assets/demo/${retired}`, import.meta.url)), false, `${retired} is retired`)
}

for (const localeFile of ['locale/en.json', 'locale/zh.json']) {
  const locale = JSON.parse(read(localeFile))
  assert.equal(typeof locale.meta.title, 'string')
  assert.equal(typeof locale.meta.description, 'string')
  assert.ok(locale.meta.title.length > 0)
  assert.ok(locale.meta.description.length > 0)
  assert.equal(locale.meta.detail, undefined)
}

// UI dictionaries are bilingual and complete.
const zhKeys = Object.keys(testApi.locales.zh).sort()
const enKeys = Object.keys(testApi.locales.en).sort()
assert.deepEqual(zhKeys, enKeys)
for (const key of zhKeys) {
  assert.ok(testApi.locales.zh[key].length > 0, `zh ${key}`)
  assert.ok(testApi.locales.en[key].length > 0, `en ${key}`)
}

// Every error code used by the store has copy in both dictionaries.
for (const code of Object.keys(testApi.errorKeys)) {
  const key = testApi.errorKeys[code]
  assert.ok(testApi.locales.zh[key], `zh error copy for ${code}`)
  assert.ok(testApi.locales.en[key], `en error copy for ${code}`)
}

// Accent colors are adjusted for both color schemes.
for (const preset of [
  '#4176e6', '#7c5cfc', '#e85d8a', '#1fa67a',
  '#e39a1a', '#d9483b', '#0e9fb5', '#5b6472',
]) {
  const tokens = testApi.createAccentTokens(preset)
  assert.ok(tokens, preset)
  for (const [name, pair] of Object.entries(tokens)) {
    assert.equal(typeof pair.light, 'string', `${preset} ${name} light`)
    assert.equal(typeof pair.dark, 'string', `${preset} ${name} dark`)
    assert.ok(pair.light.length > 0)
    assert.ok(pair.dark.length > 0)
  }
  assert.ok(testApi.contrastRatio(tokens['--dsw-alias-brand-primary'].light, '#ffffff') >= 4.49,
    `${preset} primary light contrast`)
  assert.ok(testApi.contrastRatio(tokens['--dsw-alias-brand-primary'].dark, '#0f1115') >= 4.49,
    `${preset} primary dark contrast`)
  assert.ok(testApi.contrastRatio(tokens['--dsw-alias-button-info-fill'].light, '#ffffff') >= 4.49,
    `${preset} light send-button contrast`)
  assert.ok(testApi.contrastRatio(tokens['--dsw-alias-button-info-fill'].dark, '#0f1115') >= 4.49,
    `${preset} dark info-foreground contrast`)
}
assert.equal(testApi.createAccentTokens('not-a-color'), null)
assert.equal(testApi.createAccentTokens('#abc'), null)

// Persisted settings are sanitized before they reach the runtime.
const normalized = testApi.normalizePersisted({
  enabled: 'yes',
  accent: '#ABCDEF',
  wallpaper: { currentId: '', intervalSec: -1, opacity: 9 },
  sidebar: { mode: 'nope', glassBlur: 999, glassOpacity: -2, imageOpacity: 2, imageBlur: 500 },
})
assert.equal(normalized.enabled, true)
assert.equal(normalized.accent, '#abcdef')
assert.equal(normalized.wallpaper.currentId, null)
assert.equal(normalized.wallpaper.intervalSec, 5)
assert.equal(normalized.wallpaper.opacity, 1)
assert.equal(normalized.sidebar.mode, 'default')
assert.equal(normalized.sidebar.glassBlur, 40)
assert.equal(normalized.sidebar.glassOpacity, 0)
assert.equal(normalized.sidebar.imageOpacity, 1)
assert.equal(normalized.sidebar.imageBlur, 20)

const defaults = testApi.normalizePersisted(null)
assert.equal(defaults.enabled, true)
assert.equal(defaults.accent, null)
assert.equal(defaults.wallpaper.intervalSec, 60)
assert.equal(defaults.wallpaper.opacity, 0.5)
assert.equal(defaults.sidebar.mode, 'default')

// Playlist stepping wraps in both directions.
const images = [{ id: 'a' }, { id: 'b' }, { id: 'c' }]
assert.equal(testApi.neighborImageId(images, 'a', 1), 'b')
assert.equal(testApi.neighborImageId(images, 'c', 1), 'a')
assert.equal(testApi.neighborImageId(images, 'a', -1), 'c')
assert.equal(testApi.neighborImageId(images, 'missing', 1), 'a')
assert.equal(testApi.neighborImageId(images, 'missing', -1), 'c')
assert.equal(testApi.neighborImageId([], 'a', 1), null)

// The playlist timer key changes only for playlist-relevant state.
const timerBase = testApi.playlistTimerKey(true, true, images, 60, 'a')
assert.equal(timerBase, testApi.playlistTimerKey(true, true, images, 60, 'a'))
assert.notEqual(timerBase, testApi.playlistTimerKey(true, true, images, 120, 'a'))
assert.notEqual(timerBase, testApi.playlistTimerKey(true, true, images, 60, 'b'))
assert.notEqual(timerBase, testApi.playlistTimerKey(true, true, [{ id: 'a' }, { id: 'c' }, { id: 'b' }], 60, 'a'))
assert.equal(testApi.playlistTimerKey(false, true, images, 60, 'a'), null)
assert.equal(testApi.playlistTimerKey(true, false, images, 60, 'a'), null)
assert.equal(testApi.playlistTimerKey(true, true, [{ id: 'a' }], 60, 'a'), null)

// Interval units cover seconds through days and preserve the 1-day cap.
assert.equal(testApi.intervalUnitFor(5), 'sec')
assert.equal(testApi.intervalUnitFor(90), 'sec')
assert.equal(testApi.intervalUnitFor(60), 'min')
assert.equal(testApi.intervalUnitFor(7200), 'hour')
assert.equal(testApi.intervalUnitFor(3600), 'hour')
assert.equal(testApi.intervalUnitFor(86400), 'day')
assert.equal(testApi.clampIntervalForUnit(60, 'hour'), 3600)
assert.equal(testApi.clampIntervalForUnit(3600, 'min'), 3600)
assert.equal(testApi.clampIntervalForUnit(3600, 'day'), 86400)
assert.equal(testApi.clampIntervalForUnit(86400, 'hour'), 86400)
assert.equal(testApi.clampIntervalForUnit(90000, 'day'), 86400)
assert.equal(testApi.clampIntervalForUnit(3, 'sec'), 5)
assert.equal(testApi.intervalUnitSpec('day').labelKey, 'wallpaper.unitDay')

// Clipboard files are normalized into browser Files the store can ingest.
const clipboardName = (index, extension) => `Pasted ${index + 1}.${extension}`
const pngFile = new File([new Uint8Array([137, 80, 78, 71])], 'cat.png', { type: 'image/png' })
const noTypeFile = new File([new Uint8Array([255, 216, 255])], 'cat.jpg', { type: '' })
const textFile = new File(['hello'], 'notes.txt', { type: 'text/plain' })
assert.equal(testApi.filesFromClipboardData({ files: [pngFile] }, clipboardName).length, 1)
const inferredFile = testApi.filesFromClipboardData({ files: [noTypeFile] }, clipboardName)[0]
assert.equal(inferredFile.type, 'image/jpeg')
assert.equal(inferredFile.name, 'cat.jpg')
assert.deepEqual(testApi.filesFromClipboardData({ files: [textFile] }, clipboardName), [])
assert.equal(testApi.normalizeClipboardFile(new File([new Uint8Array([1])], '', { type: 'image/webp' }), 0, clipboardName).name, 'Pasted 1.webp')
const fromItems = testApi.filesFromClipboardData({
  files: [],
  items: [{ kind: 'file', getAsFile: () => pngFile }, { kind: 'string', getAsFile: () => null }],
}, clipboardName)
assert.equal(fromItems.length, 1)
assert.equal(testApi.imageExtensionForMime('image/jpeg'), 'jpg')
assert.equal(testApi.imageExtensionForMime('image/svg+xml'), 'svg')
assert.equal(testApi.imageExtensionForMime('image/x-unknown'), 'x-unknown')
assert.equal(testApi.imageMimeForFileName('C:\\pics\\cat.PNG'), 'image/png')
assert.equal(testApi.imageMimeForFileName('notes.txt'), null)
assert.equal(typeof testApi.pasteShortcutLabel(), 'string')

// Clipboard API results are mapped to files or explicit user-facing errors.
const originalNavigator = Object.getOwnPropertyDescriptor(globalThis, 'navigator')
const originalConsoleError = console.error
try {
  console.error = () => {}
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    enumerable: true,
    value: {
      clipboard: {
        read: async () => [{
          types: ['text/html', 'image/png'],
          getType: async (type) => new Blob([new Uint8Array([137, 80, 78, 71])], { type }),
        }],
      },
    },
  })
  const read = await testApi.readClipboardImageFiles(clipboardName)
  assert.equal(read.ok, true)
  assert.equal(read.files.length, 1)
  assert.equal(read.files[0].type, 'image/png')
  assert.equal(read.files[0].name, 'Pasted 1.png')
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    enumerable: true,
    value: {
      clipboard: {
        read: async () => [{ types: ['text/plain'], getType: async () => new Blob(['text']) }],
      },
    },
  })
  assert.equal((await testApi.readClipboardImageFiles(clipboardName)).code, 'clipboardEmpty')
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    enumerable: true,
    value: {
      clipboard: {
        read: async () => {
          const error = new Error('Permission denied')
          error.name = 'NotAllowedError'
          throw error
        },
      },
    },
  })
  assert.equal((await testApi.readClipboardImageFiles(clipboardName)).code, 'clipboardDenied')
  Object.defineProperty(globalThis, 'navigator', {
    configurable: true,
    enumerable: true,
    value: { clipboard: {} },
  })
  assert.equal((await testApi.readClipboardImageFiles(clipboardName)).code, 'clipboardDenied')
} finally {
  console.error = originalConsoleError
  if (originalNavigator === undefined) delete globalThis.navigator
  else Object.defineProperty(globalThis, 'navigator', originalNavigator)
}

// The module stays self-contained and carries the selectors the runtime sets.
const clientSource = read('client.js')
assert.equal(clientSource.includes("require('@deepseek-ai/"), false)
assert.ok(testApi.css.includes('html[data-dsh-skin-wallpaper] body::before'))
assert.ok(testApi.css.includes("html[data-dsh-skin-sidebar='glass']"))
assert.ok(testApi.css.includes('--dsw-specific-sidebar-fill: transparent'))
assert.ok(testApi.css.includes("div:has(> div > [data-slot='sidebar'])"))
assert.ok(testApi.css.includes('backdrop-filter'))
assert.ok(testApi.css.includes('.dsh-skin-panel'))
assert.ok(testApi.css.includes('prefers-reduced-motion'))

const icon = read('icon.svg')
assert.ok(icon.startsWith('<svg'))
assert.ok(icon.includes('viewBox="0 0 36 36"'))
for (const forbidden of ['<script', '<style', '<image', '<foreignObject', ' onload=', ' onerror=']) {
  assert.equal(icon.includes(forbidden), false, `icon must not contain ${forbidden}`)
}

console.log(`OK — ${zhKeys.length} locale keys, ${Object.keys(testApi.errorKeys).length} error codes, all checks passed`)
