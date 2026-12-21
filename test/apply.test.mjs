import assert from 'node:assert/strict'

let captured
globalThis.window = {
  __ModuleLoader__: {
    load(definition) {
      captured = definition
    },
  },
}

const storage = new Map()
globalThis.localStorage = {
  getItem(key) { return storage.has(key) ? storage.get(key) : null },
  setItem(key, value) { storage.set(key, String(value)) },
}

const rootAttributes = new Map()
const rootStyle = new Map()
const documentElement = {
  setAttribute(name, value) { rootAttributes.set(name, String(value)) },
  removeAttribute(name) { rootAttributes.delete(name) },
  style: {
    setProperty(name, value) { rootStyle.set(name, String(value)) },
    removeProperty(name) { rootStyle.delete(name) },
  },
}
const styleNodes = []
globalThis.document = {
  documentElement,
  head: {
    appendChild(node) {
      styleNodes.push(node)
      node.connected = true
    },
  },
  createElement(tag) {
    return {
      tagName: tag,
      dataset: {},
      textContent: '',
      connected: false,
      remove() { this.connected = false },
    }
  },
  addEventListener() {},
  removeEventListener() {},
}

await import(new URL('../client.js?apply-test=' + Date.now(), import.meta.url).href)
assert.ok(captured, 'client module registered')

const mockReact = {
  createElement() {},
  useSyncExternalStore() {},
  useState() {},
  useEffect() {},
  useRef() {},
  useId() {},
}
const plugin = captured.factory(() => mockReact)

const effects = []
const localeRegistrations = []
const slotRegistrations = []
const themeCalls = []
const themeDisposals = []
const bindings = []

const ctx = {
  effect(callback, label) {
    const cleanup = callback()
    effects.push({ label, cleanup })
    return cleanup
  },
  locale: {
    bind(namespace) {
      bindings.push(namespace)
      return (key) => key
    },
    register(namespace, locale, dictionary) {
      localeRegistrations.push({ namespace, locale, keys: Object.keys(dictionary).length })
      return () => {}
    },
  },
  slots: {
    inject(key, callback) {
      const cleanup = callback()
      return cleanup
    },
    register(options, component) {
      slotRegistrations.push({ options, component })
      return () => {}
    },
  },
  theme: {
    overrideTokens(source, tokens) {
      themeCalls.push({ source, tokens: JSON.parse(JSON.stringify(tokens)) })
      return () => { themeDisposals.push(source) }
    },
  },
}

plugin.apply(ctx)

// Effects, locale dictionaries, and the two additive seats are registered.
assert.ok(styleNodes.length === 1, 'one global style sheet is mounted')
assert.equal(styleNodes[0].tagName, 'style')
assert.ok(styleNodes[0].textContent.includes('.dsh-skin-panel'))
assert.ok(styleNodes[0].connected)
assert.deepEqual(localeRegistrations.map((entry) => entry.locale), ['zh', 'en'])
assert.deepEqual(bindings, ['dsh-skin-studio'])
assert.deepEqual(slotRegistrations.map((entry) => entry.options.name), [
  'sidebar.footer.action',
  'shell.overlay',
])
assert.deepEqual(slotRegistrations.map((entry) => entry.options.id), [
  'dsh-skin-studio-open',
  'dsh-skin-studio-panel',
])
for (const entry of slotRegistrations) {
  assert.equal(entry.options.locale, 'dsh-skin-studio')
  assert.equal(typeof entry.options.inject, 'function')
  assert.equal(typeof entry.component, 'function')
}

// Defaults are deliberately neutral: enabled, but no wallpaper, sidebar
// override, accent override, or theme token layer yet.
assert.equal(rootAttributes.get('data-dsh-skin-enabled'), 'true')
assert.equal(rootAttributes.has('data-dsh-skin-sidebar'), false)
assert.equal(rootAttributes.has('data-dsh-skin-wallpaper'), false)
assert.equal(themeCalls.length, 0)

// Exercise the store/runtime bridge through the injected sidebar seat.
const skin = slotRegistrations[0].options.inject().skin
skin.actions.setAccent('#4176e6')
assert.equal(themeCalls.length, 1)
assert.equal(themeCalls[0].source, 'dsh-skin-studio')
assert.equal(typeof themeCalls[0].tokens['--dsw-alias-brand-primary'].light, 'string')
assert.equal(typeof themeCalls[0].tokens['--dsw-alias-brand-primary'].dark, 'string')
assert.equal(JSON.parse(storage.get('dsh-skin-studio.settings.v1')).accent, '#4176e6')

skin.actions.setSidebarMode('glass')
assert.equal(rootAttributes.get('data-dsh-skin-sidebar'), 'glass')
assert.equal(rootStyle.get('--dsh-skin-sidebar-glass-blur'), '18px')
assert.equal(themeCalls.length, 1, 'sidebar changes do not touch the theme token layer')
assert.ok(styleNodes[0].textContent.includes('--dsw-specific-sidebar-fill: transparent'))

skin.actions.reportError('clipboardEmpty')
assert.equal(skin.getState().error, 'clipboardEmpty')
skin.actions.clearError()
assert.equal(skin.getState().error, null)

skin.actions.setEnabled(false)
assert.equal(rootAttributes.has('data-dsh-skin-enabled'), false)
assert.equal(rootAttributes.has('data-dsh-skin-sidebar'), false)
assert.ok(themeDisposals.length >= 1, 'disabling removes the theme token layer')

skin.actions.setEnabled(true)
assert.equal(rootAttributes.get('data-dsh-skin-enabled'), 'true')
assert.equal(rootAttributes.get('data-dsh-skin-sidebar'), 'glass')

// Teardown is complete and leaves no skin attributes or root variables behind.
for (const effect of [...effects].reverse()) {
  if (typeof effect.cleanup === 'function') effect.cleanup()
}
assert.equal(rootAttributes.size, 0)
assert.equal(rootStyle.size, 0)
assert.ok(themeDisposals.length >= 1)
assert.equal(styleNodes[0].connected, false)

console.log('OK — apply, slot registration, store/runtime bridge, and teardown passed')
