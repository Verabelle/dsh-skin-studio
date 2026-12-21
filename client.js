window.__ModuleLoader__.load({
  id: '@local/dsh-skin-studio',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const NS = 'dsh-skin-studio'
    const STORAGE_KEY = 'dsh-skin-studio.settings.v1'
    const DB_NAME = 'dsh-skin-studio'
    const DB_STORE = 'images'
    const SIDEBAR_IMAGE_ID = 'sidebar'
    const MAX_IMAGES = 60
    const MAX_FILE_BYTES = 25 * 1024 * 1024
    const MIN_INTERVAL_SEC = 5
    const MAX_INTERVAL_SEC = 86400
    const THEME_SOURCE = 'dsh-skin-studio'
    const THEME_FADE_MS = 900
    const DEMO_MARKER_ID = 'meta-demo-garden-v3'
    const LEGACY_DEMO_MARKER_IDS = ['meta-demo-cats-v1', 'meta-demo-cats-v2']
    const LEGACY_DEMO_WALLPAPER_IDS = ['w-demo-cat-fish', 'w-demo-cat-duck']
    const LEGACY_DEMO_SIDEBAR_NAMES = ['叼鱼小猫.jpg', '叼鱼小猫·侧栏.jpg']
    const DEMO_ACCENT = '#e39a1a'
    const DEMO_WALLPAPER = { intervalSec: 15, opacity: 0.58 }
    const DEMO_SIDEBAR = {
      mode: 'image',
      imageOpacity: 0.55,
      imageBlur: 2,
      glassBlur: 20,
      glassOpacity: 0.55,
    }
    const resolveAssetUrl = (reference) => (
      typeof require.asset === 'function' ? require.asset(reference) : reference
    )
    const DEMO_ASSETS = [
      {
        id: 'w-demo-meadow',
        kind: 'wallpaper',
        name: '草地推车.jpg',
        url: resolveAssetUrl('plugins/@local/dsh-skin-studio/assets/demo/demo-meadow-8d688e771dcf.jpg'),
      },
    ]
    const DEMO_SIDEBAR_ASSET = {
      id: SIDEBAR_IMAGE_ID,
      kind: 'sidebar',
      name: '树屋.jpg',
      url: resolveAssetUrl('plugins/@local/dsh-skin-studio/assets/demo/demo-treehouse-873690f12c49.jpg'),
    }
    const CLIPBOARD_IMAGE_TYPES = [
      'image/png', 'image/jpeg', 'image/webp', 'image/gif',
      'image/svg+xml', 'image/bmp', 'image/avif',
    ]
    const IMAGE_MIME_BY_EXTENSION = {
      png: 'image/png',
      jpg: 'image/jpeg',
      jpeg: 'image/jpeg',
      webp: 'image/webp',
      gif: 'image/gif',
      svg: 'image/svg+xml',
      bmp: 'image/bmp',
      avif: 'image/avif',
    }
    const IMAGE_EXTENSION_BY_MIME = {
      'image/png': 'png',
      'image/jpeg': 'jpg',
      'image/webp': 'webp',
      'image/gif': 'gif',
      'image/svg+xml': 'svg',
      'image/bmp': 'bmp',
      'image/avif': 'avif',
    }
    const PASTE_TEXT_ENTRY_SELECTOR = [
      'textarea',
      'input:not([type])',
      'input[type="text"]',
      'input[type="search"]',
      'input[type="url"]',
      'input[type="email"]',
      'input[type="password"]',
      'input[type="number"]',
      'input[type="tel"]',
      '[contenteditable]:not([contenteditable="false"])',
    ].join(', ')

    const ACCENT_PRESETS = [
      { id: 'cobalt', color: '#4176e6' },
      { id: 'violet', color: '#7c5cfc' },
      { id: 'rose', color: '#e85d8a' },
      { id: 'mint', color: '#1fa67a' },
      { id: 'amber', color: '#e39a1a' },
      { id: 'coral', color: '#d9483b' },
      { id: 'teal', color: '#0e9fb5' },
      { id: 'slate', color: '#5b6472' },
    ]
    const INTERVAL_UNITS = [
      { id: 'sec', seconds: 1, min: MIN_INTERVAL_SEC, max: MAX_INTERVAL_SEC, labelKey: 'wallpaper.unitSec' },
      { id: 'min', seconds: 60, min: 1, max: 1440, labelKey: 'wallpaper.unitMin' },
      { id: 'hour', seconds: 3600, min: 1, max: 24, labelKey: 'wallpaper.unitHour' },
      { id: 'day', seconds: 86400, min: 1, max: 1, labelKey: 'wallpaper.unitDay' },
    ]

    const LOCALES = {
      zh: {
        entry: '皮肤设置',
        close: '关闭',
        dismiss: '关闭提示',
        'panel.title': '皮肤设置',
        'panel.subtitle': '背景、侧栏和主题色，实时生效',
        'panel.autoSave': '设置保存在这台设备上',
        'panel.unsaved': '部分更改未能保存，仅本次生效',
        'enable.label': '启用皮肤',
        'enable.description': '关闭后恢复 DSH 默认外观，已保存的图片不会丢失',
        'loading.images': '正在读取图片…',
        'wallpaper.title': '背景图',
        'wallpaper.description': '使用自己的图片；添加多张后会按顺序自动轮播',
        'wallpaper.add': '添加图片',
        'wallpaper.adding': '正在添加…',
        'wallpaper.empty': '还没有背景图。添加一张或多张图片开始。',
        'wallpaper.use': '使用这张图片：{name}',
        'wallpaper.inUse': '当前',
        'wallpaper.remove': '移除这张图片',
        'wallpaper.removeNamed': '移除 {name}',
        'wallpaper.confirmRemoveNamed': '再次点击移除 {name}',
        'wallpaper.confirmHint': '再次点击移除',
        'wallpaper.interval': '切换间隔',
        'wallpaper.summaryOne': '共 1 张 · 仅显示这一张',
        'wallpaper.summary': '共 {count} 张 · 每 {interval}自动切换',
        'wallpaper.unitSec': '秒',
        'wallpaper.unitMin': '分钟',
        'wallpaper.unitHour': '小时',
        'wallpaper.unitDay': '天',
        'wallpaper.opacity': '背景透明度',
        'wallpaper.prev': '上一张',
        'wallpaper.next': '下一张',
        'wallpaper.hint': '如果文字不易辨认，请降低背景透明度，或提高侧栏毛玻璃浓度。',
        'sidebar.title': '左侧栏',
        'sidebar.description': '左侧栏可以使用独立背景图，或只使用毛玻璃',
        'sidebar.modeLabel': '侧栏背景',
        'sidebar.modeDefault': '默认',
        'sidebar.modeGlass': '毛玻璃',
        'sidebar.modeImage': '图片',
        'sidebar.glassBlur': '模糊程度',
        'sidebar.glassOpacity': '玻璃浓度',
        'sidebar.imageAdd': '选择图片',
        'sidebar.imageReplace': '更换图片',
        'sidebar.imageRemove': '移除侧栏图片',
        'sidebar.imageConfirmRemove': '再次点击移除',
        'sidebar.imageOpacity': '图片透明度',
        'sidebar.imageBlur': '图片模糊',
        'sidebar.imageHint': '这张图片只用于左侧栏，不会加入背景轮播。',
        'sidebar.imageEmpty': '选择一张图片作为左侧栏背景',
        'clipboard.pasteWallpaper': '粘贴剪贴板图片',
        'clipboard.pasteSidebar': '粘贴剪贴板图片',
        'clipboard.pasteWallpaperLabel': '从剪贴板粘贴背景图',
        'clipboard.pasteSidebarLabel': '从剪贴板粘贴左侧栏背景',
        'clipboard.fileName': '粘贴图片 {number}.{extension}',
        'accent.title': '主题色',
        'accent.description': '用于按钮、链接、选中状态和高亮等强调色',
        'accent.default': '跟随 DSH',
        'accent.custom': '自定义颜色',
        'accent.reset': '恢复默认色',
        'accent.note': '浅色和深色模式会自动选择清晰可读的明度',
        'accent.preset.cobalt': '钴蓝',
        'accent.preset.violet': '暮紫',
        'accent.preset.rose': '樱粉',
        'accent.preset.mint': '薄荷',
        'accent.preset.amber': '琥珀',
        'accent.preset.coral': '朱砂',
        'accent.preset.teal': '青蓝',
        'accent.preset.slate': '石墨',
        'error.storage': '无法访问本地图片存储（IndexedDB），请检查当前环境是否允许本地存储。',
        'error.uploadType': '只能添加图片文件。',
        'error.uploadSize': '单张图片不能超过 25 MB。',
        'error.uploadLimit': '最多添加 60 张背景图。',
        'error.load': '读取已保存的图片失败。',
        'error.settingsLoad': '读取已保存的设置失败，已使用默认设置。',
        'error.imageSave': '保存图片失败：浏览器存储空间可能已满。',
        'error.save': '保存设置失败：浏览器存储空间可能已满。',
        'error.deleteFailed': '删除图片失败，请重试。',
        'error.clipboardEmpty': '剪贴板里没有图片。先复制一张图片，再试一次。',
        'error.clipboardDenied': '无法读取剪贴板。请在这个面板里直接按 Ctrl+V。',
      },
      en: {
        entry: 'Skin settings',
        close: 'Close',
        dismiss: 'Dismiss',
        'panel.title': 'Skin settings',
        'panel.subtitle': 'Wallpaper, sidebar, and accent color, applied live',
        'panel.autoSave': 'Settings are saved on this device',
        'panel.unsaved': 'Some changes could not be saved and apply only to this session',
        'enable.label': 'Enable skin',
        'enable.description': 'Off restores the default DSH look and keeps saved images',
        'loading.images': 'Loading images…',
        'wallpaper.title': 'Wallpaper',
        'wallpaper.description': 'Use your own images; multiple images rotate in order',
        'wallpaper.add': 'Add images',
        'wallpaper.adding': 'Adding…',
        'wallpaper.empty': 'No wallpaper yet. Add one or more images to get started.',
        'wallpaper.use': 'Use this image: {name}',
        'wallpaper.inUse': 'Current',
        'wallpaper.remove': 'Remove this image',
        'wallpaper.removeNamed': 'Remove {name}',
        'wallpaper.confirmRemoveNamed': 'Click again to remove {name}',
        'wallpaper.confirmHint': 'Click again to remove',
        'wallpaper.interval': 'Switch every',
        'wallpaper.summaryOne': '1 image · no rotation',
        'wallpaper.summary': '{count} images · switches every {interval}',
        'wallpaper.unitSec': 'sec',
        'wallpaper.unitMin': 'min',
        'wallpaper.unitHour': 'hr',
        'wallpaper.unitDay': 'day',
        'wallpaper.opacity': 'Wallpaper opacity',
        'wallpaper.prev': 'Previous',
        'wallpaper.next': 'Next',
        'wallpaper.hint': 'If text is hard to read, lower the wallpaper opacity or raise the sidebar glass density.',
        'sidebar.title': 'Sidebar',
        'sidebar.description': 'Use a separate sidebar background or just frosted glass',
        'sidebar.modeLabel': 'Sidebar background',
        'sidebar.modeDefault': 'Default',
        'sidebar.modeGlass': 'Glass',
        'sidebar.modeImage': 'Image',
        'sidebar.glassBlur': 'Blur',
        'sidebar.glassOpacity': 'Glass density',
        'sidebar.imageAdd': 'Choose image',
        'sidebar.imageReplace': 'Replace image',
        'sidebar.imageRemove': 'Remove sidebar image',
        'sidebar.imageConfirmRemove': 'Click again to remove',
        'sidebar.imageOpacity': 'Image opacity',
        'sidebar.imageBlur': 'Image blur',
        'sidebar.imageHint': 'This image is used only in the sidebar and does not join the wallpaper rotation.',
        'sidebar.imageEmpty': 'Choose an image for the sidebar background',
        'clipboard.pasteWallpaper': 'Paste clipboard image',
        'clipboard.pasteSidebar': 'Paste clipboard image',
        'clipboard.pasteWallpaperLabel': 'Paste a wallpaper from the clipboard',
        'clipboard.pasteSidebarLabel': 'Paste a sidebar background from the clipboard',
        'clipboard.fileName': 'Pasted image {number}.{extension}',
        'accent.title': 'Accent color',
        'accent.description': 'Changes buttons, links, selections, and highlights',
        'accent.default': 'Default DSH',
        'accent.custom': 'Custom color',
        'accent.reset': 'Reset color',
        'accent.note': 'Light and dark modes automatically use readable shades',
        'accent.preset.cobalt': 'Cobalt',
        'accent.preset.violet': 'Violet',
        'accent.preset.rose': 'Rose',
        'accent.preset.mint': 'Mint',
        'accent.preset.amber': 'Amber',
        'accent.preset.coral': 'Coral',
        'accent.preset.teal': 'Teal',
        'accent.preset.slate': 'Slate',
        'error.storage': 'Local image storage (IndexedDB) is unavailable. Check that this environment allows local storage.',
        'error.uploadType': 'Only image files can be added.',
        'error.uploadSize': 'Each image must be 25 MB or smaller.',
        'error.uploadLimit': 'You can add up to 60 wallpaper images.',
        'error.load': 'Could not read saved images.',
        'error.settingsLoad': 'Could not read saved settings; defaults are in use.',
        'error.imageSave': 'Could not save the image; the browser storage may be full.',
        'error.save': 'Could not save settings; the browser storage may be full.',
        'error.deleteFailed': 'Could not remove the image; please try again.',
        'error.clipboardEmpty': 'There is no image in the clipboard. Copy an image first, then try again.',
        'error.clipboardDenied': 'Could not read the clipboard. Press Ctrl+V inside this panel instead.',
      },
    }

    const ERROR_KEYS = {
      storage: 'error.storage',
      uploadType: 'error.uploadType',
      uploadSize: 'error.uploadSize',
      uploadLimit: 'error.uploadLimit',
      load: 'error.load',
      settingsLoad: 'error.settingsLoad',
      imageSave: 'error.imageSave',
      save: 'error.save',
      deleteFailed: 'error.deleteFailed',
      clipboardEmpty: 'error.clipboardEmpty',
      clipboardDenied: 'error.clipboardDenied',
    }

    const SKIN_CSS = `
/* ---------- App-wide skin surface ---------- */
html[data-dsh-skin-wallpaper] body {
  background-color: #ffffff;
}
html[data-dsh-skin-wallpaper] body[data-ds-dark-theme] {
  background-color: rgb(21 21 23);
}
/* AppFrame paints the Windows caption row and the frame with the sidebar
   token. Keep the caption row as-is, but expose the wallpaper below it. */
html[data-dsh-skin-wallpaper] #root div:has(> div > [data-slot='sidebar']) {
  background: transparent;
}
html[data-dsh-skin-wallpaper] body::before,
html[data-dsh-skin-wallpaper] body::after {
  content: '';
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  opacity: 0;
  transition: opacity var(--dsh-skin-fade-ms, 900ms) ease;
  will-change: opacity;
}
html[data-dsh-skin-wallpaper] body::before { background-image: var(--dsh-skin-bg-a, none); }
html[data-dsh-skin-wallpaper] body::after { background-image: var(--dsh-skin-bg-b, none); }
html[data-dsh-skin-wallpaper][data-dsh-skin-layer='a'] body::before,
html[data-dsh-skin-wallpaper][data-dsh-skin-layer='b'] body::after {
  opacity: var(--dsh-skin-bg-opacity, 0.6);
}

/* ---------- Sidebar skin ---------- */
/* :where keeps this declaration at (0,1,1), so AppFrame's drawer mode always
   wins the position property while the skin's later paint rules stay in effect. */
html[data-dsh-skin-sidebar] :where(div:has(> [data-slot='sidebar'])) {
  position: relative;
  isolation: isolate;
}
html[data-dsh-skin-sidebar] #root div:has(> [data-slot='sidebar'])::before {
  content: '';
  position: absolute;
  z-index: -1;
  pointer-events: none;
}
html[data-dsh-skin-sidebar] #root div:has(> [data-slot='sidebar']) {
  --dsw-specific-sidebar-fill: transparent;
}
html[data-dsh-skin-sidebar='default'] #root div:has(> [data-slot='sidebar']) {
  background: rgb(249 250 251);
}
html[data-dsh-skin-sidebar='default'] body[data-ds-dark-theme] #root div:has(> [data-slot='sidebar']) {
  background: rgb(27 27 28);
}
html[data-dsh-skin-sidebar='glass'] #root div:has(> [data-slot='sidebar']) {
  background: transparent;
}
html[data-dsh-skin-sidebar='glass'] #root div:has(> [data-slot='sidebar'])::before {
  inset: 0;
  background: rgb(255 255 255 / var(--dsh-skin-sidebar-glass-opacity, 0.62));
  -webkit-backdrop-filter: blur(var(--dsh-skin-sidebar-glass-blur, 18px)) saturate(1.25);
  backdrop-filter: blur(var(--dsh-skin-sidebar-glass-blur, 18px)) saturate(1.25);
}
html[data-dsh-skin-sidebar='glass'] body[data-ds-dark-theme] #root div:has(> [data-slot='sidebar'])::before {
  background: rgb(24 25 29 / var(--dsh-skin-sidebar-glass-opacity, 0.62));
}
html[data-dsh-skin-sidebar='image'] #root div:has(> [data-slot='sidebar']) {
  background: rgb(249 250 251);
}
html[data-dsh-skin-sidebar='image'] body[data-ds-dark-theme] #root div:has(> [data-slot='sidebar']) {
  background: rgb(27 27 28);
}
html[data-dsh-skin-sidebar='image'] #root div:has(> [data-slot='sidebar'])::before {
  inset: -64px;
  background-image: var(--dsh-skin-sidebar-image, none);
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  opacity: var(--dsh-skin-sidebar-image-opacity, 0.82);
  filter: blur(var(--dsh-skin-sidebar-image-blur, 0px));
}

/* ---------- Sidebar footer entry ---------- */
.dsh-skin-footer-trigger {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: var(--dsh-sidebar-label-gap, 6px);
  width: auto;
  height: 42px;
  margin: 0;
  padding: 0 calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px));
  box-sizing: border-box;
  border: none;
  border-radius: var(--dsw-radius-md);
  border-inline: var(--dsh-sidebar-paint-inset, 3px) solid transparent;
  background: transparent;
  background-clip: padding-box;
  cursor: pointer;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 14px;
  line-height: 22px;
  text-align: left;
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  .dsh-skin-footer-trigger:hover {
    background-color: var(--dsw-alias-interactive-bg-hover);
  }
}
.dsh-skin-footer-trigger-rail {
  flex: none;
  width: 36px;
  height: 36px;
  margin: 0;
  justify-content: center;
  gap: 0;
  padding: 0;
  border-inline: 0;
  background-clip: border-box;
}
.dsh-skin-footer-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.dsh-skin-footer-label {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

/* ---------- Floating settings panel ---------- */
.dsh-skin-panel {
  position: fixed;
  z-index: 900;
  top: max(16px, var(--dsh-frame-overlay-top, 16px));
  right: 20px;
  display: flex;
  flex-direction: column;
  width: 380px;
  max-width: calc(100vw - 32px);
  max-height: calc(100vh - 2 * max(16px, var(--dsh-frame-overlay-top, 16px)));
  box-sizing: border-box;
  overflow: hidden;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 18px;
  background: var(--dsw-alias-bg-layer-2);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 86%, transparent);
  -webkit-backdrop-filter: blur(28px) saturate(1.25);
  backdrop-filter: blur(28px) saturate(1.25);
  box-shadow: var(--dsw-elevation-prominent);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family, inherit);
  font-size: 13px;
  line-height: 1.45;
  -webkit-app-region: no-drag;
  animation: dsh-skin-panel-in 160ms ease-out;
}
.dsh-skin-panel:focus {
  outline: none;
}
@keyframes dsh-skin-panel-in {
  from { opacity: 0; transform: translateY(-6px) scale(0.985); }
  to { opacity: 1; transform: none; }
}
.dsh-skin-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 14px 12px 18px;
}
.dsh-skin-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  letter-spacing: -0.01em;
}
.dsh-skin-subtitle {
  margin: 3px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 17px;
}
.dsh-skin-icon-btn,
.dsh-skin-close {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  .dsh-skin-icon-btn:hover,
  .dsh-skin-close:hover {
    background-color: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}
.dsh-skin-body {
  display: flex;
  flex-direction: column;
  padding: 0 18px 6px;
  overflow-y: auto;
  overscroll-behavior: contain;
}
.dsh-skin-enable {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 12px 0 14px;
  border-top: 0.5px solid var(--dsw-alias-border-l2);
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
}
.dsh-skin-enable-copy {
  min-width: 0;
}
.dsh-skin-enable-title {
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}
.dsh-skin-enable-desc {
  margin-top: 2px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 16px;
}
.dsh-skin-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 0 14px;
}
.dsh-skin-section + .dsh-skin-section {
  border-top: 0.5px solid var(--dsw-alias-border-l2);
}
.dsh-skin-section-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.dsh-skin-section-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
}
.dsh-skin-section-desc {
  margin: 2px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-skin-btn {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 30px;
  padding: 0 11px;
  box-sizing: border-box;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-button-elevated-fill);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  .dsh-skin-btn:hover:not(:disabled) {
    background: var(--dsw-alias-interactive-bg-hover);
  }
}
.dsh-skin-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.dsh-skin-btn-primary {
  border-color: transparent;
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-primary-foreground);
}
@media (hover: hover) {
  .dsh-skin-btn-primary:hover:not(:disabled) {
    background: var(--dsw-alias-button-primary-hover);
  }
}
.dsh-skin-btn-quiet {
  border-color: transparent;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
}
.dsh-skin-btn-sm {
  height: 26px;
  padding: 0 9px;
  font-size: 11px;
}
.dsh-skin-switch {
  position: relative;
  flex: none;
  width: 38px;
  height: 22px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: var(--dsw-alias-interactive-bg-active);
  cursor: pointer;
  transition: background-color 150ms ease;
  -webkit-app-region: no-drag;
}
.dsh-skin-switch[aria-checked='true'] {
  background: var(--dsw-alias-brand-primary);
}
.dsh-skin-switch:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.dsh-skin-switch-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--dsw-alias-switch-thumb);
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.22);
  transition: transform 150ms ease;
}
.dsh-skin-switch[aria-checked='true'] .dsh-skin-switch-thumb {
  transform: translateX(16px);
}
.dsh-skin-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.dsh-skin-field-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-skin-field-value {
  color: var(--dsw-alias-label-primary);
  font-variant-numeric: tabular-nums;
  font-weight: 500;
}
.dsh-skin-range {
  width: 100%;
  margin: 0;
  accent-color: var(--dsw-alias-brand-primary);
  cursor: pointer;
}
.dsh-skin-inline {
  display: flex;
  align-items: center;
  gap: 8px;
}
.dsh-skin-number,
.dsh-skin-select {
  height: 30px;
  box-sizing: border-box;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
}
.dsh-skin-number {
  width: 88px;
  padding: 0 8px;
}
.dsh-skin-select {
  padding: 0 8px;
}
.dsh-skin-number:focus-visible,
.dsh-skin-select:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 1px;
}
.dsh-skin-number:disabled,
.dsh-skin-select:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.dsh-skin-hint {
  margin: 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 16px;
}
.dsh-skin-paste {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-height: 34px;
  padding: 0 10px;
  box-sizing: border-box;
  border: 0.5px dashed var(--dsw-alias-border-l4);
  border-radius: 10px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  text-align: left;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  .dsh-skin-paste:hover:not(:disabled) {
    border-color: var(--dsw-alias-brand-primary);
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
  .dsh-skin-paste:hover:not(:disabled) .dsh-skin-paste-icon {
    color: var(--dsw-alias-label-primary);
  }
}
.dsh-skin-paste:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.dsh-skin-paste-icon {
  flex: none;
  display: inline-flex;
  color: var(--dsw-alias-label-tertiary);
}
.dsh-skin-paste-label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.dsh-skin-paste-shortcut {
  flex: none;
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 6px;
  box-sizing: border-box;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 5px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-tertiary);
  font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
  font-size: 10px;
  line-height: 16px;
}
.dsh-skin-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.dsh-skin-thumb {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l3);
}
.dsh-skin-thumb[data-active='true'] {
  box-shadow: 0 0 0 2px var(--dsw-alias-brand-primary);
}
.dsh-skin-thumb-btn {
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
}
.dsh-skin-thumb-btn img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 200ms ease;
}
.dsh-skin-thumb-btn:focus-visible {
  outline-offset: -3px;
  border-radius: 10px;
}
@media (hover: hover) {
  .dsh-skin-thumb-btn:hover img {
    transform: scale(1.035);
  }
}
.dsh-skin-thumb-badge {
  position: absolute;
  left: 5px;
  top: 5px;
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 18px;
  padding: 0 5px;
  border-radius: 999px;
  background: rgb(0 0 0 / 0.6);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  color: #ffffff;
  font-size: 10px;
  line-height: 12px;
  pointer-events: none;
}
.dsh-skin-thumb-remove {
  position: absolute;
  right: 4px;
  top: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background: rgb(0 0 0 / 0.55);
  color: #ffffff;
  cursor: pointer;
  opacity: 0;
  transition: opacity 120ms ease, background-color 120ms ease;
  -webkit-app-region: no-drag;
}
.dsh-skin-thumb-remove[data-confirm='true'],
.dsh-skin-thumb-remove[data-confirm='true']:hover {
  background: var(--dsw-alias-state-error-primary);
  opacity: 1;
}
@media (hover: hover) {
  .dsh-skin-thumb:hover .dsh-skin-thumb-remove,
  .dsh-skin-thumb-remove:focus-visible {
    opacity: 1;
  }
  .dsh-skin-thumb-remove:hover {
    background: rgb(0 0 0 / 0.76);
  }
}
@media (hover: none) {
  .dsh-skin-thumb-remove {
    opacity: 1;
  }
}
.dsh-skin-add-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  aspect-ratio: 4 / 3;
  padding: 6px;
  box-sizing: border-box;
  border: 1px dashed var(--dsw-alias-border-l4);
  border-radius: 10px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 11px;
  line-height: 14px;
  text-align: center;
  cursor: pointer;
}
@media (hover: hover) {
  .dsh-skin-add-tile:hover:not(:disabled) {
    border-color: var(--dsw-alias-brand-primary);
    background: var(--dsw-alias-interactive-bg-hover);
    color: var(--dsw-alias-label-primary);
  }
}
.dsh-skin-add-tile:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.dsh-skin-thumb-confirm-label {
  position: absolute;
  inset: auto 0 0;
  padding: 4px;
  background: rgb(0 0 0 / 0.6);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
  color: #ffffff;
  font-size: 10px;
  line-height: 12px;
  text-align: center;
  pointer-events: none;
}
.dsh-skin-empty {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--dsw-alias-interactive-bg-hover);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-skin-empty-icon {
  flex: none;
  display: inline-flex;
  margin-top: 1px;
  color: var(--dsw-alias-label-tertiary);
}
.dsh-skin-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.dsh-skin-actions-group {
  display: flex;
  align-items: center;
  gap: 4px;
}
.dsh-skin-stepper {
  display: inline-flex;
  align-items: center;
  gap: 2px;
}
.dsh-skin-seg {
  display: flex;
  gap: 2px;
  padding: 2px;
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-interactive-bg-hover);
}
.dsh-skin-seg-btn {
  flex: 1;
  height: 28px;
  padding: 0 8px;
  border: none;
  border-radius: calc(var(--dsw-radius-md) - 2px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  .dsh-skin-seg-btn:hover {
    color: var(--dsw-alias-label-primary);
  }
}
.dsh-skin-seg-btn[aria-pressed='true'] {
  background: var(--dsw-alias-bg-layer-2);
  box-shadow: 0 1px 2px rgb(0 0 0 / 0.08), inset 0 0 0 0.5px var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
}
.dsh-skin-side-empty {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border: 1px dashed var(--dsw-alias-border-l4);
  border-radius: 10px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-skin-side-preview {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-1);
}
.dsh-skin-side-preview img {
  display: block;
  flex: none;
  width: 88px;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: 7px;
  background: var(--dsw-alias-bg-layer-2);
}
.dsh-skin-side-preview-meta {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.dsh-skin-side-preview-name {
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.dsh-skin-side-preview-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px;
}
.dsh-skin-swatches {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 9px;
  padding: 2px;
}
.dsh-skin-swatch {
  position: relative;
  flex: none;
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 0.08);
  cursor: pointer;
  transition: transform 120ms ease;
  -webkit-app-region: no-drag;
}
@media (hover: hover) {
  .dsh-skin-swatch:hover {
    transform: scale(1.08);
  }
}
.dsh-skin-swatch[aria-pressed='true']::after {
  content: '';
  position: absolute;
  inset: -4px;
  border: 2px solid var(--dsw-alias-label-primary);
  border-radius: 50%;
}
.dsh-skin-color-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.dsh-skin-color-label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
}
.dsh-skin-color-input {
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0.5px solid var(--dsw-alias-border-l3);
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
}
.dsh-skin-color-input::-webkit-color-swatch-wrapper {
  padding: 2px;
}
.dsh-skin-color-input::-webkit-color-swatch {
  border: none;
  border-radius: 6px;
}
.dsh-skin-color-code {
  color: var(--dsw-alias-label-tertiary);
  font-family: var(--ds-font-family-code, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
  font-size: 11px;
  line-height: 16px;
}
.dsh-skin-alert {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-top: 10px;
  padding: 9px 10px;
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
  color: var(--dsw-alias-state-error-primary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-skin-alert-text {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.dsh-skin-alert .dsh-skin-icon-btn {
  width: 22px;
  height: 22px;
  color: currentColor;
}
.dsh-skin-loading {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}
.dsh-skin-foot {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 9px 18px 12px;
  border-top: 0.5px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 16px;
}
.dsh-skin-foot-dot {
  flex: none;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary);
}
.dsh-skin-foot-dot-warn {
  background: var(--dsw-alias-state-warn-primary);
}
.dsh-skin-panel :is(button, input, select, .dsh-skin-color-input):focus-visible,
.dsh-skin-footer-trigger:focus-visible {
  outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}
.dsh-skin-number:focus-visible,
.dsh-skin-select:focus-visible {
  outline-offset: 1px;
}
@media (max-width: 560px) {
  .dsh-skin-panel {
    top: max(8px, var(--dsh-frame-overlay-top, 8px));
    right: 8px;
    bottom: 8px;
    left: 8px;
    width: auto;
    max-width: none;
    max-height: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  html[data-dsh-skin-wallpaper] body::before,
  html[data-dsh-skin-wallpaper] body::after {
    transition: none;
  }
  .dsh-skin-panel {
    animation: none;
  }
  .dsh-skin-switch,
  .dsh-skin-switch-thumb,
  .dsh-skin-thumb-btn img,
  .dsh-skin-swatch {
    transition: none;
  }
}
`

    // ---------------------------------------------------------------------
    // Pure helpers
    // ---------------------------------------------------------------------

    function clampNumber(value, min, max, fallback) {
      const number = typeof value === 'number' ? value : Number(value)
      if (!Number.isFinite(number)) return fallback
      return Math.min(max, Math.max(min, number))
    }

    function clampInt(value, min, max, fallback) {
      return Math.round(clampNumber(value, min, max, fallback))
    }

    function isHexColor(value) {
      return typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value)
    }

    function parseHex(value) {
      if (!isHexColor(value)) return null
      return {
        r: Number.parseInt(value.slice(1, 3), 16),
        g: Number.parseInt(value.slice(3, 5), 16),
        b: Number.parseInt(value.slice(5, 7), 16),
      }
    }

    function toHex(color) {
      const encode = (channel) => Math.round(Math.min(255, Math.max(0, channel))).toString(16).padStart(2, '0')
      return '#' + encode(color.r) + encode(color.g) + encode(color.b)
    }

    function asColor(value) {
      if (typeof value === 'string') return parseHex(value)
      if (value && typeof value === 'object' && 'r' in value && 'g' in value && 'b' in value) return value
      return null
    }

    function linearChannel(value) {
      const channel = value / 255
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    }

    function luminance(colorValue) {
      const color = asColor(colorValue)
      if (!color) return 0
      return 0.2126 * linearChannel(color.r) + 0.7152 * linearChannel(color.g) + 0.0722 * linearChannel(color.b)
    }

    function contrastRatio(foreground, background) {
      const a = luminance(foreground)
      const b = luminance(background)
      return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
    }

    function mixColor(from, to, amount) {
      return {
        r: from.r + (to.r - from.r) * amount,
        g: from.g + (to.g - from.g) * amount,
        b: from.b + (to.b - from.b) * amount,
      }
    }

    /** Move a color toward black/white until it reaches the requested contrast. */
    function ensureContrast(foreground, background, minimum, toward) {
      const fg = asColor(foreground)
      const bg = asColor(background)
      const target = asColor(toward)
      if (!fg || !bg || !target) return typeof foreground === 'string' ? foreground : '#000000'
      if (contrastRatio(fg, bg) >= minimum) return toHex(fg)
      let low = 0
      let high = 1
      let best = target
      for (let i = 0; i < 28; i += 1) {
        const middle = (low + high) / 2
        const candidate = mixColor(fg, target, middle)
        if (contrastRatio(candidate, bg) >= minimum) {
          best = candidate
          high = middle
        } else {
          low = middle
        }
      }
      // The binary search works in floating point; an 8-bit rounded hex value
      // can land a hair below the target, so verify the rounded color and creep
      // a little further toward the contrast extreme when necessary.
      const result = toHex(best)
      if (contrastRatio(result, bg) >= minimum) return result
      for (let step = 0.004; step <= 0.3; step += 0.004) {
        const candidate = toHex(mixColor(fg, target, Math.min(1, high + step)))
        if (contrastRatio(candidate, bg) >= minimum) return candidate
      }
      return toHex(mixColor(fg, target, 1))
    }

    function createAccentTokens(color) {
      if (!isHexColor(color)) return null
      const base = color.toLowerCase()
      const light = ensureContrast(base, '#ffffff', 4.5, '#000000')
      const dark = ensureContrast(base, '#0f1115', 4.5, '#ffffff')
      const lightHover = toHex(mixColor(parseHex(light), { r: 0, g: 0, b: 0 }, 0.12))
      const darkHover = toHex(mixColor(parseHex(dark), { r: 255, g: 255, b: 255 }, 0.12))
      const infoLight = ensureContrast(base, '#ffffff', 4.5, '#000000')
      const infoLightHover = toHex(mixColor(parseHex(infoLight), { r: 255, g: 255, b: 255 }, 0.12))
      const infoDarkHover = toHex(mixColor(parseHex(dark), { r: 15, g: 17, b: 21 }, 0.12))
      const lightSoft = toHex(mixColor(parseHex(light), { r: 255, g: 255, b: 255 }, 0.84))
      const darkSoft = toHex(mixColor(parseHex(dark), { r: 21, g: 21, b: 23 }, 0.78))
      return {
        '--dsw-alias-brand-primary': { light, dark },
        '--dsw-alias-button-primary-hover': { light: lightHover, dark: darkHover },
        '--dsw-alias-brand-primary-new-colorprimary-new-color': { light, dark },
        '--dsw-alias-state-business-primary': { light, dark },
        '--dsw-alias-state-business-tertiary': { light: lightSoft, dark: darkSoft },
        '--dsw-alias-link': { light, dark },
        '--dsw-alias-button-info-fill': { light: infoLight, dark },
        '--dsw-alias-button-info-hover': { light: infoLightHover, dark: infoDarkHover },
        '--dsw-alias-trajectory-accent': { light, dark },
        '--dsw-focus-ring-color': { light, dark },
      }
    }

    function neighborImageId(images, currentId, delta) {
      if (!Array.isArray(images) || images.length === 0) return null
      const index = images.findIndex((image) => image.id === currentId)
      const base = index < 0 ? (delta < 0 ? 0 : -1) : index
      const next = (base + delta + images.length) % images.length
      return images[next] ? images[next].id : null
    }

    /** Only changes to this key should restart the playlist timer. */
    function playlistTimerKey(enabled, hasWallpaper, images, intervalSec, currentId) {
      if (!enabled || !hasWallpaper || !Array.isArray(images) || images.length < 2) return null
      return `${intervalSec}|${currentId}|${images.map((image) => image.id).join(',')}`
    }

    function intervalUnitSpec(unitId) {
      return INTERVAL_UNITS.find(unit => unit.id === unitId) ?? INTERVAL_UNITS[0]
    }

    function intervalUnitFor(seconds) {
      for (let index = INTERVAL_UNITS.length - 1; index >= 0; index -= 1) {
        const unit = INTERVAL_UNITS[index]
        if (seconds >= unit.seconds && seconds % unit.seconds === 0) return unit.id
      }
      return 'sec'
    }

    function clampIntervalForUnit(seconds, unitId) {
      const unit = intervalUnitSpec(unitId)
      const raw = Number(seconds) / unit.seconds
      const value = Math.min(unit.max, Math.max(unit.min, Math.round(Number.isFinite(raw) ? raw : unit.min)))
      return value * unit.seconds
    }

    function imageExtensionForMime(type) {
      if (typeof type !== 'string') return 'png'
      const normalized = type.toLowerCase().split(';')[0].trim()
      const extension = IMAGE_EXTENSION_BY_MIME[normalized]
      if (extension !== undefined) return extension
      const declared = normalized.split('/')[1] || ''
      return /^[a-z0-9.+-]+$/.test(declared) ? declared.replace('+xml', '') : 'png'
    }

    function imageMimeForFileName(name) {
      if (typeof name !== 'string') return null
      const base = name.toLowerCase().split(/[\\/]/).pop() || ''
      const dot = base.lastIndexOf('.')
      if (dot < 0) return null
      return IMAGE_MIME_BY_EXTENSION[base.slice(dot + 1)] || null
    }

    function normalizeClipboardFile(file, index, nameFor) {
      if (!file) return null
      let type = typeof file.type === 'string' ? file.type.toLowerCase() : ''
      if (!type.startsWith('image/')) {
        const inferred = imageMimeForFileName(file.name || '')
        if (inferred === null) return null
        type = inferred
      }
      const extension = imageExtensionForMime(type)
      let name = typeof file.name === 'string' ? file.name.trim() : ''
      if (name === '') name = nameFor(index, extension)
      if (file.type === type && file.name === name) return file
      try {
        return new File([file], name, {
          type,
          lastModified: typeof file.lastModified === 'number' ? file.lastModified : Date.now(),
        })
      } catch (error) {
        console.error('[dsh-skin-studio] could not normalize a clipboard image', error)
        return null
      }
    }

    function filesFromClipboardData(transfer, nameFor) {
      if (!transfer) return []
      const direct = []
      for (const file of Array.from(transfer.files || [])) {
        const normalized = normalizeClipboardFile(file, direct.length, nameFor)
        if (normalized !== null) direct.push(normalized)
      }
      if (direct.length > 0) return direct
      const fromItems = []
      for (const item of Array.from(transfer.items || [])) {
        if (!item || item.kind !== 'file' || typeof item.getAsFile !== 'function') continue
        const normalized = normalizeClipboardFile(item.getAsFile(), fromItems.length, nameFor)
        if (normalized !== null) fromItems.push(normalized)
      }
      return fromItems
    }

    async function readClipboardImageFiles(nameFor) {
      if (typeof navigator === 'undefined' || !navigator.clipboard || typeof navigator.clipboard.read !== 'function') {
        return { ok: false, code: 'clipboardDenied' }
      }
      let items
      try {
        items = await navigator.clipboard.read()
      } catch (error) {
        console.error('[dsh-skin-studio] could not read the clipboard', error)
        const name = error && typeof error.name === 'string' ? error.name : ''
        return { ok: false, code: name === 'NotFoundError' || name === 'DataError' ? 'clipboardEmpty' : 'clipboardDenied' }
      }
      const files = []
      for (const item of Array.isArray(items) ? items : []) {
        try {
          const types = Array.isArray(item && item.types) ? item.types : []
          const type = CLIPBOARD_IMAGE_TYPES.find(candidate => types.includes(candidate))
            ?? types.find(candidate => typeof candidate === 'string' && candidate.startsWith('image/'))
          if (!type || !item || typeof item.getType !== 'function') continue
          const blob = await item.getType(type)
          if (!blob || typeof blob.size !== 'number' || blob.size === 0) continue
          files.push(new File([blob], nameFor(files.length, imageExtensionForMime(type)), {
            type,
            lastModified: Date.now(),
          }))
        } catch (error) {
          console.error('[dsh-skin-studio] could not read a clipboard image', error)
        }
      }
      return files.length > 0 ? { ok: true, files } : { ok: false, code: 'clipboardEmpty' }
    }

    function pasteShortcutLabel() {
      let platform = ''
      if (typeof navigator !== 'undefined') {
        platform = navigator.userAgentData && typeof navigator.userAgentData.platform === 'string'
          ? navigator.userAgentData.platform
          : (typeof navigator.platform === 'string' ? navigator.platform : '')
      }
      return /mac|iphone|ipad/i.test(platform) ? '⌘V' : 'Ctrl+V'
    }

    function normalizePersisted(raw) {
      const source = raw && typeof raw === 'object' ? raw : {}
      const wallpaper = source.wallpaper && typeof source.wallpaper === 'object' ? source.wallpaper : {}
      const sidebar = source.sidebar && typeof source.sidebar === 'object' ? source.sidebar : {}
      const mode = sidebar.mode === 'default' || sidebar.mode === 'glass' || sidebar.mode === 'image'
        ? sidebar.mode
        : 'default'
      return {
        enabled: typeof source.enabled === 'boolean' ? source.enabled : true,
        accent: isHexColor(source.accent) ? source.accent.toLowerCase() : null,
        wallpaper: {
          currentId: typeof wallpaper.currentId === 'string' && wallpaper.currentId !== '' ? wallpaper.currentId : null,
          intervalSec: clampInt(wallpaper.intervalSec, MIN_INTERVAL_SEC, MAX_INTERVAL_SEC, 60),
          opacity: clampNumber(wallpaper.opacity, 0, 1, 0.5),
        },
        sidebar: {
          mode,
          glassBlur: clampInt(sidebar.glassBlur, 0, 40, 18),
          glassOpacity: clampNumber(sidebar.glassOpacity, 0, 1, 0.62),
          imageOpacity: clampNumber(sidebar.imageOpacity, 0, 1, 0.82),
          imageBlur: clampInt(sidebar.imageBlur, 0, 20, 0),
        },
      }
    }

    function createDefaultState() {
      return {
        ready: false,
        imageStorageAvailable: true,
        busy: false,
        error: null,
        unsaved: false,
        open: false,
        enabled: true,
        accent: null,
        wallpaper: {
          currentId: null,
          intervalSec: 60,
          opacity: 0.5,
        },
        sidebar: {
          mode: 'default',
          glassBlur: 18,
          glassOpacity: 0.62,
          imageOpacity: 0.82,
          imageBlur: 0,
        },
        images: [],
        sidebarImage: null,
      }
    }

    // ---------------------------------------------------------------------
    // IndexedDB (image blobs stay in this browser profile)
    // ---------------------------------------------------------------------

    function openDatabase() {
      return new Promise((resolve, reject) => {
        if (typeof indexedDB === 'undefined') {
          reject(new Error('IndexedDB is unavailable'))
          return
        }
        let request
        try {
          request = indexedDB.open(DB_NAME, 1)
        } catch (error) {
          reject(error)
          return
        }
        request.onupgradeneeded = () => {
          const database = request.result
          if (!database.objectStoreNames.contains(DB_STORE)) {
            database.createObjectStore(DB_STORE, { keyPath: 'id' })
          }
        }
        request.onsuccess = () => { resolve(request.result) }
        request.onerror = () => { reject(request.error || new Error('Could not open image storage')) }
        request.onblocked = () => { reject(new Error('Image storage upgrade is blocked')) }
      })
    }

    function getAllRecords(database) {
      return new Promise((resolve, reject) => {
        const transaction = database.transaction(DB_STORE, 'readonly')
        const request = transaction.objectStore(DB_STORE).getAll()
        request.onsuccess = () => { resolve(Array.isArray(request.result) ? request.result : []) }
        request.onerror = () => { reject(request.error || new Error('Could not read images')) }
      })
    }

    function putRecords(database, records, removedIds) {
      return new Promise((resolve, reject) => {
        const transaction = database.transaction(DB_STORE, 'readwrite')
        const store = transaction.objectStore(DB_STORE)
        for (const record of records) store.put(record)
        for (const id of removedIds || []) store.delete(id)
        transaction.oncomplete = () => { resolve() }
        transaction.onerror = () => { reject(transaction.error || new Error('Could not save images')) }
        transaction.onabort = () => { reject(transaction.error || new Error('Could not save images')) }
      })
    }

    function deleteRecord(database, id) {
      return new Promise((resolve, reject) => {
        const transaction = database.transaction(DB_STORE, 'readwrite')
        transaction.objectStore(DB_STORE).delete(id)
        transaction.oncomplete = () => { resolve() }
        transaction.onerror = () => { reject(transaction.error || new Error('Could not delete image')) }
        transaction.onabort = () => { reject(transaction.error || new Error('Could not delete image')) }
      })
    }

    function newImageId() {
      const random = typeof globalThis.crypto !== 'undefined' && typeof globalThis.crypto.randomUUID === 'function'
        ? globalThis.crypto.randomUUID()
        : Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
      return 'w-' + random
    }

    // ---------------------------------------------------------------------
    // Store
    // ---------------------------------------------------------------------

    function readInitialState() {
      const base = createDefaultState()
      let raw
      try {
        if (typeof localStorage === 'undefined') throw new Error('localStorage is unavailable')
        raw = localStorage.getItem(STORAGE_KEY)
      } catch (error) {
        console.error('[dsh-skin-studio] could not read settings', error)
        return { ...base, error: 'settingsLoad' }
      }
      if (raw == null) return base
      try {
        return { ...base, ...normalizePersisted(JSON.parse(raw)) }
      } catch (error) {
        console.error('[dsh-skin-studio] could not parse settings', error)
        return { ...base, error: 'settingsLoad' }
      }
    }

    function serializeSettings(state) {
      return {
        version: 1,
        enabled: state.enabled,
        accent: state.accent,
        wallpaper: {
          currentId: state.wallpaper.currentId,
          intervalSec: state.wallpaper.intervalSec,
          opacity: state.wallpaper.opacity,
        },
        sidebar: {
          mode: state.sidebar.mode,
          glassBlur: state.sidebar.glassBlur,
          glassOpacity: state.sidebar.glassOpacity,
          imageOpacity: state.sidebar.imageOpacity,
          imageBlur: state.sidebar.imageBlur,
        },
      }
    }

    function createSkinStore() {
      const listeners = new Set()
      let disposed = false
      let initStarted = false
      let dbPromise = null
      let lastFocus = null
      let state = readInitialState()

      function getState() {
        return state
      }

      function subscribe(listener) {
        listeners.add(listener)
        return () => { listeners.delete(listener) }
      }

      function commit(patch, options) {
        if (disposed) return
        const shouldPersist = options === undefined || options.persist !== false
        let next = { ...state, ...patch }
        if (shouldPersist) {
          try {
            if (typeof localStorage === 'undefined') throw new Error('localStorage is unavailable')
            localStorage.setItem(STORAGE_KEY, JSON.stringify(serializeSettings(next)))
            next = { ...next, unsaved: false, error: next.error === 'save' ? null : next.error }
          } catch (error) {
            console.error('[dsh-skin-studio] could not save settings', error)
            next = { ...next, error: 'save', unsaved: true }
          }
        }
        state = next
        for (const listener of Array.from(listeners)) {
          try {
            listener()
          } catch (error) {
            console.error('[dsh-skin-studio] listener failed', error)
          }
        }
      }

      function fail(code) {
        commit({ error: code }, { persist: false })
      }

      function setWallpaper(patch, options) {
        commit({ wallpaper: { ...state.wallpaper, ...patch } }, options)
      }

      function setSidebar(patch, options) {
        commit({ sidebar: { ...state.sidebar, ...patch } }, options)
      }

      async function init() {
        if (initStarted || disposed) return
        initStarted = true
        if (typeof indexedDB === 'undefined') {
          commit({ ready: true, imageStorageAvailable: false, error: 'storage' }, { persist: false })
          return
        }
        let database
        try {
          database = await openDatabase()
        } catch (error) {
          console.error('[dsh-skin-studio] could not open image storage', error)
          commit({ ready: true, imageStorageAvailable: false, error: 'storage' }, { persist: false })
          return
        }
        if (disposed) {
          database.close()
          return
        }
        dbPromise = Promise.resolve(database)
        let records
        try {
          records = await getAllRecords(database)
        } catch (error) {
          console.error('[dsh-skin-studio] could not read images', error)
          commit({ ready: true, imageStorageAvailable: false, error: 'load' }, { persist: false })
          return
        }
        if (disposed) return
        const images = []
        let sidebarImage = null
        let demoSeeded = false
        let legacyDemoSeen = false
        const legacyMarkerIds = []
        for (const record of records) {
          if (!record || typeof record !== 'object') continue
          if (record.id === DEMO_MARKER_ID) {
            demoSeeded = true
            continue
          }
          if (LEGACY_DEMO_MARKER_IDS.includes(record.id)) {
            legacyDemoSeen = true
            legacyMarkerIds.push(record.id)
            continue
          }
          const blob = record.blob
          if (typeof Blob === 'undefined' || !(blob instanceof Blob)) continue
          let url
          try {
            url = URL.createObjectURL(blob)
          } catch (error) {
            console.error('[dsh-skin-studio] could not open a saved image', error)
            continue
          }
          const image = {
            id: typeof record.id === 'string' && record.id ? record.id : newImageId(),
            kind: record.kind === 'sidebar' ? 'sidebar' : 'wallpaper',
            name: typeof record.name === 'string' && record.name ? record.name : 'image',
            type: typeof record.type === 'string' ? record.type : (blob.type || ''),
            size: typeof record.size === 'number' && Number.isFinite(record.size) ? record.size : blob.size,
            addedAt: typeof record.addedAt === 'number' && Number.isFinite(record.addedAt) ? record.addedAt : 0,
            url,
          }
          if (image.kind === 'sidebar' || image.id === SIDEBAR_IMAGE_ID) {
            if (sidebarImage) URL.revokeObjectURL(sidebarImage.url)
            sidebarImage = image
          } else {
            images.push(image)
          }
        }
        images.sort((left, right) => left.addedAt - right.addedAt || String(left.id).localeCompare(String(right.id)))
        let currentId = state.wallpaper.currentId
        if (currentId !== null && !images.some((image) => image.id === currentId)) currentId = null
        if (currentId === null && images.length > 0) currentId = images[0].id
        let useDemoSettings = false
        if (!demoSeeded) {
          const legacyWallpapers = images.filter((image) => LEGACY_DEMO_WALLPAPER_IDS.includes(image.id))
          const legacyWallpaperIds = new Set(legacyWallpapers.map((image) => image.id))
          const legacySidebar = sidebarImage !== null && LEGACY_DEMO_SIDEBAR_NAMES.includes(sidebarImage.name)
          const emptyLibrary = images.length === 0 && sidebarImage === null
          const remainingWallpaperCount = images.length - legacyWallpapers.length
          const shouldSeedWallpaper = legacyWallpapers.length > 0 || remainingWallpaperCount === 0
          const canSeedWallpaper = shouldSeedWallpaper && remainingWallpaperCount + DEMO_ASSETS.length <= MAX_IMAGES
          const shouldSeedSidebar = sidebarImage === null || legacySidebar
          useDemoSettings = !legacyDemoSeen && emptyLibrary
          const assets = [
            ...(canSeedWallpaper ? DEMO_ASSETS : []),
            ...(shouldSeedSidebar ? [DEMO_SIDEBAR_ASSET] : []),
          ]
          try {
            let demoRecords = []
            if (assets.length > 0) {
              const fetched = await Promise.all(assets.map(async (asset) => {
                const response = await fetch(asset.url)
                if (!response || !response.ok) throw new Error(`demo asset HTTP ${response ? response.status : 'error'}`)
                const blob = await response.blob()
                if (!blob || blob.size === 0) throw new Error('demo asset is empty')
                return { asset, blob }
              }))
              if (disposed) return
              const stamp = Date.now()
              demoRecords = fetched.map(({ asset, blob }, index) => ({
                id: asset.id,
                kind: asset.kind,
                name: asset.name,
                type: blob.type || 'image/jpeg',
                size: blob.size,
                addedAt: stamp + index,
                blob,
              }))
            }
            if (disposed) return
            const idsToRemove = [...new Set([...legacyMarkerIds, ...legacyWallpaperIds])]
            await putRecords(database, [
              ...demoRecords,
              { id: DEMO_MARKER_ID, kind: 'meta', name: 'demo', addedAt: Date.now() },
            ], idsToRemove)
            if (disposed) return
            for (let index = images.length - 1; index >= 0; index -= 1) {
              if (legacyWallpaperIds.has(images[index].id)) {
                URL.revokeObjectURL(images[index].url)
                images.splice(index, 1)
              }
            }
            for (const record of demoRecords) {
              if (record.kind === 'sidebar') {
                if (sidebarImage) URL.revokeObjectURL(sidebarImage.url)
                sidebarImage = { ...record, url: URL.createObjectURL(record.blob) }
              } else {
                images.push({ ...record, url: URL.createObjectURL(record.blob) })
              }
            }
            images.sort((left, right) => left.addedAt - right.addedAt || String(left.id).localeCompare(String(right.id)))
            if (useDemoSettings) {
              currentId = DEMO_ASSETS[0].id
            } else if (currentId === null || !images.some((image) => image.id === currentId)) {
              currentId = images.some((image) => image.id === DEMO_ASSETS[0].id)
                ? DEMO_ASSETS[0].id
                : (images.length > 0 ? images[0].id : null)
            }
          } catch (error) {
            useDemoSettings = false
            console.error('[dsh-skin-studio] could not install the demo images', error)
          }
        }
        const patch = {
          ready: true,
          imageStorageAvailable: true,
          images,
          sidebarImage,
          wallpaper: { ...state.wallpaper, currentId },
        }
        if (useDemoSettings) {
          patch.enabled = true
          patch.accent = DEMO_ACCENT
          patch.wallpaper = { ...state.wallpaper, ...DEMO_WALLPAPER, currentId: DEMO_ASSETS[0].id }
          patch.sidebar = { ...state.sidebar, ...DEMO_SIDEBAR }
          patch.error = null
        }
        commit(patch)
      }

      async function addWallpaper(files, options) {
        const incoming = Array.from(files || []).filter(Boolean)
        if (incoming.length === 0) return
        if (!state.ready || !state.imageStorageAvailable) {
          fail('storage')
          return
        }
        const images = incoming.filter((file) => typeof file.type === 'string' && file.type.startsWith('image/'))
        if (images.length !== incoming.length) {
          fail('uploadType')
          return
        }
        if (images.some((file) => file.size > MAX_FILE_BYTES)) {
          fail('uploadSize')
          return
        }
        if (state.images.length + images.length > MAX_IMAGES) {
          fail('uploadLimit')
          return
        }
        commit({ error: null, busy: true }, { persist: false })
        const added = []
        try {
          const database = await dbPromise
          if (!database) throw new Error('Image storage is not ready')
          const stamp = Date.now()
          const records = images.map((file, index) => ({
            id: newImageId(),
            kind: 'wallpaper',
            name: file.name || 'image',
            type: file.type || '',
            size: file.size,
            addedAt: stamp + index,
            blob: file,
          }))
          await putRecords(database, records)
          if (disposed) return
          for (const record of records) {
            added.push({ ...record, url: URL.createObjectURL(record.blob) })
          }
          const nextImages = [...state.images, ...added].sort(
            (left, right) => left.addedAt - right.addedAt || String(left.id).localeCompare(String(right.id)),
          )
          let currentId = state.wallpaper.currentId
          if (currentId === null && nextImages.length > 0) currentId = nextImages[0].id
          if (options && options.activate === true && added.length > 0) currentId = added[0].id
          commit({
            images: nextImages,
            wallpaper: { ...state.wallpaper, currentId },
            busy: false,
            error: null,
          })
        } catch (error) {
          console.error('[dsh-skin-studio] could not add images', error)
          for (const image of added) URL.revokeObjectURL(image.url)
          commit({ busy: false, error: 'imageSave' }, { persist: false })
        }
      }

      async function removeWallpaper(id) {
        if (!state.images.some((image) => image.id === id)) return
        commit({ error: null }, { persist: false })
        try {
          const database = await dbPromise
          if (!database) throw new Error('Image storage is not ready')
          await deleteRecord(database, id)
        } catch (error) {
          console.error('[dsh-skin-studio] could not remove image', error)
          commit({ error: 'deleteFailed' }, { persist: false })
          return
        }
        if (disposed) return
        const target = state.images.find((image) => image.id === id)
        if (!target) return
        const oldImages = state.images
        const oldIndex = oldImages.findIndex((image) => image.id === id)
        const images = oldImages.filter((image) => image.id !== id)
        URL.revokeObjectURL(target.url)
        let currentId = state.wallpaper.currentId
        if (currentId === id || (currentId !== null && !images.some((image) => image.id === currentId))) {
          currentId = images.length > 0 ? images[Math.min(oldIndex, images.length - 1)].id : null
        }
        commit({ images, wallpaper: { ...state.wallpaper, currentId } })
      }

      async function addSidebarImage(files) {
        const file = Array.from(files || []).find(Boolean)
        if (!file) return
        if (!state.ready || !state.imageStorageAvailable) {
          fail('storage')
          return
        }
        if (typeof file.type !== 'string' || !file.type.startsWith('image/')) {
          fail('uploadType')
          return
        }
        if (file.size > MAX_FILE_BYTES) {
          fail('uploadSize')
          return
        }
        commit({ error: null, busy: true }, { persist: false })
        try {
          const database = await dbPromise
          if (!database) throw new Error('Image storage is not ready')
          const record = {
            id: SIDEBAR_IMAGE_ID,
            kind: 'sidebar',
            name: file.name || 'sidebar-image',
            type: file.type || '',
            size: file.size,
            addedAt: Date.now(),
            blob: file,
          }
          await putRecords(database, [record])
          if (disposed) return
          const url = URL.createObjectURL(file)
          if (state.sidebarImage) URL.revokeObjectURL(state.sidebarImage.url)
          commit({
            sidebarImage: { ...record, url },
            sidebar: { ...state.sidebar, mode: 'image' },
            busy: false,
            error: null,
          })
        } catch (error) {
          console.error('[dsh-skin-studio] could not add the sidebar image', error)
          commit({ busy: false, error: 'imageSave' }, { persist: false })
        }
      }

      async function removeSidebarImage() {
        if (!state.sidebarImage) return
        commit({ error: null }, { persist: false })
        try {
          const database = await dbPromise
          if (!database) throw new Error('Image storage is not ready')
          await deleteRecord(database, SIDEBAR_IMAGE_ID)
        } catch (error) {
          console.error('[dsh-skin-studio] could not remove the sidebar image', error)
          commit({ error: 'deleteFailed' }, { persist: false })
          return
        }
        if (disposed) return
        if (!state.sidebarImage) return
        URL.revokeObjectURL(state.sidebarImage.url)
        commit({ sidebarImage: null })
      }

      const actions = {
        openPanel() {
          if (typeof document !== 'undefined') lastFocus = document.activeElement
          commit({ open: true }, { persist: false })
        },
        togglePanel() {
          if (state.open) {
            actions.closePanel()
          } else {
            actions.openPanel()
          }
        },
        closePanel() {
          commit({ open: false }, { persist: false })
          const target = lastFocus
          lastFocus = null
          const visible = (element) => {
            if (!element || typeof element.focus !== 'function') return false
            if (element.isConnected === false) return false
            if (typeof element.closest === 'function' && element.closest('[inert], [hidden]')) return false
            return typeof element.getClientRects !== 'function' || element.getClientRects().length > 0
          }
          let next = visible(target) ? target : null
          if (next === null && typeof document !== 'undefined') {
            // The sidebar footer (and its trigger) can disappear while the
            // panel is open, for example when the sidebar collapses. Prefer
            // the always-visible toggle over dropping focus on the body.
            next = [...document.querySelectorAll('[data-sidebar-toggle], [data-sidebar-opener]')]
              .find(visible) ?? null
          }
          if (next !== null) {
            setTimeout(() => {
              try {
                next.focus()
              } catch (error) {
                console.error('[dsh-skin-studio] could not restore focus', error)
              }
            }, 0)
          }
        },
        clearError() {
          commit({ error: null }, { persist: false })
        },
        reportError(code) {
          commit({ error: code }, { persist: false })
        },
        setEnabled(enabled) {
          commit({ enabled: Boolean(enabled) })
        },
        setAccent(color) {
          if (color === null || color === undefined) {
            commit({ accent: null, error: null })
            return
          }
          if (!isHexColor(color)) return
          commit({ accent: color.toLowerCase(), error: null })
        },
        setInterval(seconds) {
          setWallpaper({ intervalSec: clampInt(seconds, MIN_INTERVAL_SEC, MAX_INTERVAL_SEC, 60) })
        },
        setWallpaperOpacity(opacity) {
          setWallpaper({ opacity: clampNumber(opacity, 0, 1, 0.5) })
        },
        selectWallpaper(id) {
          if (!state.images.some((image) => image.id === id)) return
          setWallpaper({ currentId: id })
        },
        stepWallpaper(delta) {
          const id = neighborImageId(state.images, state.wallpaper.currentId, delta < 0 ? -1 : 1)
          if (id !== null) setWallpaper({ currentId: id })
        },
        setSidebarMode(mode) {
          if (mode !== 'default' && mode !== 'glass' && mode !== 'image') return
          setSidebar({ mode })
        },
        setGlassBlur(value) {
          setSidebar({ glassBlur: clampInt(value, 0, 40, 18) })
        },
        setGlassOpacity(value) {
          setSidebar({ glassOpacity: clampNumber(value, 0, 1, 0.62) })
        },
        setImageOpacity(value) {
          setSidebar({ imageOpacity: clampNumber(value, 0, 1, 0.82) })
        },
        setImageBlur(value) {
          setSidebar({ imageBlur: clampInt(value, 0, 20, 0) })
        },
        addWallpaper,
        removeWallpaper,
        addSidebarImage,
        removeSidebarImage,
      }

      function dispose() {
        if (disposed) return
        disposed = true
        for (const image of state.images) URL.revokeObjectURL(image.url)
        if (state.sidebarImage) URL.revokeObjectURL(state.sidebarImage.url)
        listeners.clear()
        if (dbPromise) {
          dbPromise.then((database) => { database.close() }).catch(() => {})
        }
      }

      return {
        getState,
        subscribe,
        actions,
        init,
        dispose,
      }
    }

    // ---------------------------------------------------------------------
    // Runtime: document surface, theme layer, playlist timer
    // ---------------------------------------------------------------------

    const ROOT_ATTRIBUTES = [
      'data-dsh-skin-enabled',
      'data-dsh-skin-wallpaper',
      'data-dsh-skin-layer',
      'data-dsh-skin-sidebar',
    ]
    const ROOT_VARIABLES = [
      '--dsh-skin-bg-a',
      '--dsh-skin-bg-b',
      '--dsh-skin-bg-opacity',
      '--dsh-skin-fade-ms',
      '--dsh-skin-sidebar-image',
      '--dsh-skin-sidebar-image-opacity',
      '--dsh-skin-sidebar-image-blur',
      '--dsh-skin-sidebar-glass-blur',
      '--dsh-skin-sidebar-glass-opacity',
    ]

    function installRuntime(ctx, store) {
      if (typeof document === 'undefined') return () => {}
      const root = document.documentElement
      let timer = null
      let layer = null
      let lastShownId = null
      let themeLayerDisposer = null
      let lastTokenKey = null
      let lastTimerKey = null

      const setAttribute = (name, value) => {
        if (value === null || value === undefined) root.removeAttribute(name)
        else root.setAttribute(name, value)
      }
      const setVariable = (name, value) => {
        if (value === null || value === undefined) root.style.removeProperty(name)
        else root.style.setProperty(name, value)
      }
      const clearTimer = () => {
        if (timer !== null) {
          clearTimeout(timer)
          timer = null
        }
      }

      function applyTokens(tokens) {
        const key = JSON.stringify(tokens)
        if (key === lastTokenKey) return
        lastTokenKey = key
        if (themeLayerDisposer !== null) {
          themeLayerDisposer()
          themeLayerDisposer = null
        }
        if (Object.keys(tokens).length > 0) {
          themeLayerDisposer = ctx.theme.overrideTokens(THEME_SOURCE, tokens)
        }
      }

      function apply(state) {
        const enabled = state.enabled === true
        const imageById = new Map(state.images.map((image) => [image.id, image]))
        const current = enabled && state.wallpaper.opacity > 0
          ? imageById.get(state.wallpaper.currentId)
          : undefined
        const hasWallpaper = Boolean(current && current.url)
        const sidebarImage = state.sidebarImage
        const effectiveSidebarMode = state.sidebar.mode === 'image' && !sidebarImage
          ? 'default'
          : state.sidebar.mode
        const hasSidebarPaint = enabled && (effectiveSidebarMode !== 'default' || hasWallpaper)
        const sidebarMode = hasSidebarPaint ? effectiveSidebarMode : null

        setAttribute('data-dsh-skin-enabled', enabled ? 'true' : null)
        setAttribute('data-dsh-skin-sidebar', sidebarMode)

        if (!hasWallpaper) {
          setAttribute('data-dsh-skin-wallpaper', null)
          setAttribute('data-dsh-skin-layer', null)
          setVariable('--dsh-skin-bg-a', null)
          setVariable('--dsh-skin-bg-b', null)
          setVariable('--dsh-skin-bg-opacity', null)
          setVariable('--dsh-skin-fade-ms', null)
          layer = null
          lastShownId = null
        } else {
          const url = `url("${current.url}")`
          setAttribute('data-dsh-skin-wallpaper', 'true')
          if (layer === null) {
            layer = 'a'
            setVariable('--dsh-skin-bg-a', url)
            setVariable('--dsh-skin-bg-b', null)
            setAttribute('data-dsh-skin-layer', 'a')
          } else if (lastShownId !== current.id) {
            const next = layer === 'a' ? 'b' : 'a'
            setVariable(next === 'a' ? '--dsh-skin-bg-a' : '--dsh-skin-bg-b', url)
            setAttribute('data-dsh-skin-layer', next)
            layer = next
          } else {
            setVariable(layer === 'a' ? '--dsh-skin-bg-a' : '--dsh-skin-bg-b', url)
          }
          lastShownId = current.id
          setVariable('--dsh-skin-bg-opacity', String(state.wallpaper.opacity))
          setVariable('--dsh-skin-fade-ms', `${THEME_FADE_MS}ms`)
        }

        const nextTimerKey = playlistTimerKey(
          enabled,
          hasWallpaper,
          state.images,
          state.wallpaper.intervalSec,
          state.wallpaper.currentId,
        )
        if (nextTimerKey !== lastTimerKey) {
          lastTimerKey = nextTimerKey
          clearTimer()
          if (nextTimerKey !== null) {
            timer = setTimeout(() => {
              timer = null
              const live = store.getState()
              if (!live.enabled || live.images.length < 2 || live.wallpaper.opacity <= 0) return
              const id = neighborImageId(live.images, live.wallpaper.currentId, 1)
              if (id !== null) store.actions.selectWallpaper(id)
            }, state.wallpaper.intervalSec * 1000)
          }
        }

        if (sidebarMode !== null) {
          setVariable('--dsh-skin-sidebar-glass-blur', `${state.sidebar.glassBlur}px`)
          setVariable('--dsh-skin-sidebar-glass-opacity', String(state.sidebar.glassOpacity))
          if (sidebarImage) {
            setVariable('--dsh-skin-sidebar-image', `url("${sidebarImage.url}")`)
            setVariable('--dsh-skin-sidebar-image-opacity', String(state.sidebar.imageOpacity))
            setVariable('--dsh-skin-sidebar-image-blur', `${state.sidebar.imageBlur}px`)
          } else {
            setVariable('--dsh-skin-sidebar-image', null)
            setVariable('--dsh-skin-sidebar-image-opacity', null)
            setVariable('--dsh-skin-sidebar-image-blur', null)
          }
        } else {
          setVariable('--dsh-skin-sidebar-image', null)
          setVariable('--dsh-skin-sidebar-image-opacity', null)
          setVariable('--dsh-skin-sidebar-image-blur', null)
          setVariable('--dsh-skin-sidebar-glass-blur', null)
          setVariable('--dsh-skin-sidebar-glass-opacity', null)
        }

        const tokens = {}
        if (enabled) {
          if (state.accent) {
            const accent = createAccentTokens(state.accent)
            if (accent) Object.assign(tokens, accent)
          }
          if (hasWallpaper) {
            tokens['--dsw-alias-bg-base'] = { light: 'transparent', dark: 'transparent' }
          }
        }
        applyTokens(tokens)
      }

      const unsubscribe = store.subscribe(() => { apply(store.getState()) })
      apply(store.getState())

      return () => {
        unsubscribe()
        clearTimer()
        for (const attribute of ROOT_ATTRIBUTES) root.removeAttribute(attribute)
        for (const variable of ROOT_VARIABLES) root.style.removeProperty(variable)
        if (themeLayerDisposer !== null) {
          themeLayerDisposer()
          themeLayerDisposer = null
        }
      }
    }

    function installStyles() {
      if (typeof document === 'undefined') return () => {}
      const style = document.createElement('style')
      style.dataset.dshSkinStudio = ''
      style.textContent = SKIN_CSS
      document.head.appendChild(style)
      return () => { style.remove() }
    }

    // ---------------------------------------------------------------------
    // UI helpers
    // ---------------------------------------------------------------------

    const ICON_PATHS = {
      close: ['M3.5 3.5l9 9', 'M12.5 3.5l-9 9'],
      plus: ['M8 3.5v9', 'M3.5 8h9'],
      check: ['M3 8.3l3.1 3.1L13 4.7'],
      chevronLeft: ['M9.8 3.2L5 8l4.8 4.8'],
      chevronRight: ['M6.2 3.2L11 8l-4.8 4.8'],
      clipboard: [
        'M5.6 3.2H4.3c-.7 0-1.3.6-1.3 1.3v8.2c0 .7.6 1.3 1.3 1.3h7.4c.7 0 1.3-.6 1.3-1.3V4.5c0-.7-.6-1.3-1.3-1.3h-1.3',
        'M5.8 3.5c0-.6.5-1.1 1.1-1.1h2.2c.6 0 1.1.5 1.1 1.1v1.2H5.8V3.5z',
        'M5.5 8h5',
        'M5.5 10.6h3.2',
      ],
      image: ['M2.5 3.5h11v9h-11z', 'M5.7 7.1a1.1 1.1 0 100-2.2 1.1 1.1 0 000 2.2z', 'M3 11l3.1-3.1 2.7 2.7L10.3 9 13 11.6'],
      palette: [
        'M8 2.3c-3.4 0-6 2.6-6 5.7s2.6 5.7 6 5.7c1 0 1.7-.5 1.7-1.3 0-.6-.4-1-.4-1.5 0-.5.4-.9 1.1-.9h1.2c1.4 0 2.4-1 2.4-2.4 0-2.9-2.7-5.3-6-5.3z',
        'M4.9 8.1a.75.75 0 100-1.5.75.75 0 000 1.5z',
        'M6.1 5.5a.75.75 0 100-1.5.75.75 0 000 1.5z',
        'M9 4.8a.75.75 0 100-1.5.75.75 0 000 1.5z',
        'M11.1 6.9a.75.75 0 100-1.5.75.75 0 000 1.5z',
      ],
    }

    function Icon({ name, size = 16 }) {
      const paths = ICON_PATHS[name] || []
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 16 16',
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          'aria-hidden': true,
          focusable: 'false',
        },
        paths.map((d, index) => h('path', { key: index, d })),
      )
    }

    function useSkinState(skin, selector) {
      return React.useSyncExternalStore(
        skin.subscribe,
        () => (selector ? selector(skin.getState()) : skin.getState()),
        () => (selector ? selector(skin.getState()) : skin.getState()),
      )
    }

    function selectOpen(state) {
      return state.open
    }

    function errorMessage(t, code) {
      const key = ERROR_KEYS[code]
      return key ? t(key) : t('error.save')
    }

    function formatPercent(value) {
      return `${Math.round(value * 100)}%`
    }

    function formatBlur(value) {
      return `${Math.round(value)} px`
    }

    function Switch({ checked, onChange, label, disabled }) {
      return h(
        'button',
        {
          type: 'button',
          role: 'switch',
          'aria-checked': checked,
          'aria-label': label,
          disabled,
          className: 'dsh-skin-switch',
          onClick: () => { onChange(!checked) },
        },
        h('span', { className: 'dsh-skin-switch-thumb', 'aria-hidden': true }),
      )
    }

    function SkinSidebarButton({ wide, t, skin }) {
      const open = useSkinState(skin, selectOpen)
      return h(
        'button',
        {
          type: 'button',
          className: 'dsh-skin-footer-trigger' + (wide ? '' : ' dsh-skin-footer-trigger-rail'),
          'aria-label': t('entry'),
          'aria-haspopup': 'dialog',
          'aria-expanded': open,
          title: t('entry'),
          onClick: skin.actions.togglePanel,
        },
        h('span', { className: 'dsh-skin-footer-icon', 'aria-hidden': true }, h(Icon, { name: 'palette', size: wide ? 16 : 18 })),
        wide && h('span', { className: 'dsh-skin-footer-label' }, t('entry')),
      )
    }

    function WallpaperTile({ image, active, confirming, t, skin, onRemove }) {
      return h(
        'div',
        { className: 'dsh-skin-thumb', 'data-active': active ? 'true' : undefined },
        h(
          'button',
          {
            type: 'button',
            className: 'dsh-skin-thumb-btn',
            'aria-label': t('wallpaper.use', { name: image.name }),
            'aria-pressed': active,
            title: image.name,
            onClick: () => { skin.actions.selectWallpaper(image.id) },
          },
          h('img', { src: image.url, alt: '', loading: 'lazy', draggable: false }),
        ),
        active && h(
          'span',
          { className: 'dsh-skin-thumb-badge' },
          h(Icon, { name: 'check', size: 11 }),
          t('wallpaper.inUse'),
        ),
        confirming && h(
          'span',
          { className: 'dsh-skin-thumb-confirm-label' },
          t('wallpaper.confirmHint'),
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'dsh-skin-thumb-remove',
            'data-confirm': confirming ? 'true' : undefined,
            'aria-label': confirming
              ? t('wallpaper.confirmRemoveNamed', { name: image.name })
              : t('wallpaper.removeNamed', { name: image.name }),
            title: confirming ? t('wallpaper.confirmHint') : t('wallpaper.remove'),
            onClick: onRemove,
          },
          h(Icon, { name: confirming ? 'check' : 'close', size: 12 }),
        ),
      )
    }

    function SkinPanel({ skin, t }) {
      const state = useSkinState(skin)
      const panelRef = React.useRef(null)
      const wallpaperInputRef = React.useRef(null)
      const sidebarInputRef = React.useRef(null)
      const titleId = React.useId()
      const [intervalUnit, setIntervalUnit] = React.useState(() => intervalUnitFor(state.wallpaper.intervalSec))
      const [confirmId, setConfirmId] = React.useState(null)
      const confirmTimerRef = React.useRef(null)
      const pasteTargetRef = React.useRef('wallpaper')
      const latestRef = React.useRef(null)

      const unitSpec = intervalUnitSpec(intervalUnit)
      const factor = unitSpec.seconds
      const displayValue = Math.min(
        unitSpec.max,
        Math.max(unitSpec.min, Math.round(state.wallpaper.intervalSec / factor)),
      )
      const [intervalDraft, setIntervalDraft] = React.useState(String(displayValue))

      React.useEffect(() => { setIntervalDraft(String(displayValue)) }, [displayValue, intervalUnit])
      React.useEffect(() => {
        panelRef.current?.focus?.({ preventScroll: true })
      }, [])
      React.useEffect(() => () => {
        if (confirmTimerRef.current !== null) clearTimeout(confirmTimerRef.current)
      }, [])

      const actions = skin.actions
      latestRef.current = { state, t, actions }
      const uploadDisabled = !state.ready || !state.imageStorageAvailable || state.busy
      const atLimit = state.images.length >= MAX_IMAGES
      const wallpaperUploadDisabled = uploadDisabled || atLimit
      const intervalDisabled = state.images.length < 2
      const hasImages = state.images.length > 0
      const sidebarImage = state.sidebarImage
      const activeAccent = state.accent
      const sidebarConfirming = confirmId === SIDEBAR_IMAGE_ID
      const shortcutLabel = pasteShortcutLabel()

      function focusPanel() {
        panelRef.current?.focus?.({ preventScroll: true })
      }

      function confirmRemoval(id) {
        if (confirmId === id) {
          if (confirmTimerRef.current !== null) {
            clearTimeout(confirmTimerRef.current)
            confirmTimerRef.current = null
          }
          setConfirmId(null)
          return true
        }
        if (confirmTimerRef.current !== null) clearTimeout(confirmTimerRef.current)
        setConfirmId(id)
        confirmTimerRef.current = setTimeout(() => {
          confirmTimerRef.current = null
          setConfirmId(null)
        }, 4000)
        return false
      }

      function removeWallpaperRequest(image) {
        if (!confirmRemoval(image.id)) return
        void actions.removeWallpaper(image.id).then(focusPanel)
      }

      function removeSidebarImageRequest() {
        if (!confirmRemoval(SIDEBAR_IMAGE_ID)) return
        void actions.removeSidebarImage().then(focusPanel)
      }

      function commitInterval() {
        const parsed = Number.parseInt(intervalDraft, 10)
        if (!Number.isFinite(parsed)) {
          setIntervalDraft(String(displayValue))
          return
        }
        const value = Math.min(unitSpec.max, Math.max(unitSpec.min, parsed))
        actions.setInterval(value * factor)
        setIntervalDraft(String(value))
      }

      function onIntervalDraft(value) {
        setIntervalDraft(value)
        if (!/^\d+$/.test(value)) return
        const parsed = Number.parseInt(value, 10)
        if (parsed >= unitSpec.min && parsed <= unitSpec.max) actions.setInterval(parsed * factor)
      }

      function switchIntervalUnit(nextUnit) {
        if (nextUnit === intervalUnit) return
        actions.setInterval(clampIntervalForUnit(state.wallpaper.intervalSec, nextUnit))
        setIntervalUnit(nextUnit)
      }

      function onWallpaperFiles(event) {
        const files = Array.from(event.target.files || [])
        event.target.value = ''
        if (files.length > 0) void actions.addWallpaper(files)
      }

      function onSidebarFiles(event) {
        const files = Array.from(event.target.files || []).slice(0, 1)
        event.target.value = ''
        if (files.length > 0) void actions.addSidebarImage(files)
      }

      async function pasteFromClipboard(target) {
        if (!state.ready || !state.imageStorageAvailable || state.busy) return
        if (target === 'wallpaper' && state.images.length >= MAX_IMAGES) {
          actions.reportError('uploadLimit')
          return
        }
        pasteTargetRef.current = target
        const nameFor = (index, extension) => t('clipboard.fileName', { number: index + 1, extension })
        let result
        try {
          result = await readClipboardImageFiles(nameFor)
        } catch (error) {
          console.error('[dsh-skin-studio] could not read the clipboard', error)
          result = { ok: false, code: 'clipboardDenied' }
        }
        if (!result.ok) {
          actions.reportError(result.code)
          return
        }
        if (target === 'sidebar') {
          await actions.addSidebarImage(result.files)
        } else {
          await actions.addWallpaper(result.files, { activate: true })
        }
      }

      function startPaste(target) {
        pasteTargetRef.current = target
        void pasteFromClipboard(target)
      }

      function renderPasteButton(target) {
        const disabled = target === 'wallpaper' ? wallpaperUploadDisabled : uploadDisabled
        const label = target === 'wallpaper' ? t('clipboard.pasteWallpaperLabel') : t('clipboard.pasteSidebarLabel')
        return h(
          'button',
          {
            type: 'button',
            className: 'dsh-skin-paste',
            disabled,
            'aria-label': label,
            'aria-keyshortcuts': 'Control+V',
            title: label,
            onClick: () => { startPaste(target) },
          },
          h('span', { className: 'dsh-skin-paste-icon', 'aria-hidden': true }, h(Icon, { name: 'clipboard', size: 14 })),
          h('span', { className: 'dsh-skin-paste-label' }, target === 'wallpaper' ? t('clipboard.pasteWallpaper') : t('clipboard.pasteSidebar')),
          h('kbd', { className: 'dsh-skin-paste-shortcut', 'aria-hidden': true }, shortcutLabel),
        )
      }

      React.useEffect(() => {
        const onPaste = (event) => {
          if (event.defaultPrevented) return
          const panel = panelRef.current
          if (panel === null || event.clipboardData === null) return
          const path = typeof event.composedPath === 'function' ? event.composedPath() : []
          const origin = path[0]
          if (origin && typeof origin.closest === 'function' && origin.closest(PASTE_TEXT_ENTRY_SELECTOR) !== null) return
          const targetNode = event.target
          const active = document.activeElement
          const inside = (targetNode instanceof Node && panel.contains(targetNode))
            || (active instanceof Node && panel.contains(active))
          if (!inside) return
          const latest = latestRef.current
          if (latest === null) return
          const nameFor = (index, extension) => latest.t('clipboard.fileName', { number: index + 1, extension })
          const files = filesFromClipboardData(event.clipboardData, nameFor)
          if (files.length === 0) return
          event.preventDefault()
          event.stopPropagation()
          if (!latest.state.ready || !latest.state.imageStorageAvailable || latest.state.busy) return
          const target = pasteTargetRef.current
          if (target === 'sidebar') {
            void latest.actions.addSidebarImage(files)
          } else if (latest.state.images.length >= MAX_IMAGES) {
            latest.actions.reportError('uploadLimit')
          } else {
            void latest.actions.addWallpaper(files, { activate: true })
          }
        }
        document.addEventListener('paste', onPaste, true)
        return () => { document.removeEventListener('paste', onPaste, true) }
      }, [])

      const intervalLabel = `${displayValue} ${t(unitSpec.labelKey)}`
      const wallpaperSummary = state.images.length === 1
        ? t('wallpaper.summaryOne')
        : t('wallpaper.summary', { count: state.images.length, interval: intervalLabel })

      return h(
        'section',
        {
          ref: panelRef,
          className: 'dsh-skin-panel',
          role: 'dialog',
          'aria-modal': 'false',
          'aria-labelledby': titleId,
          tabIndex: -1,
        },
        h(
          'div',
          { className: 'dsh-skin-head' },
          h(
            'div',
            null,
            h('h2', { id: titleId, className: 'dsh-skin-title' }, t('panel.title')),
            h('p', { className: 'dsh-skin-subtitle' }, t('panel.subtitle')),
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'dsh-skin-close',
              'aria-label': t('close'),
              title: t('close'),
              onClick: actions.closePanel,
            },
            h(Icon, { name: 'close', size: 14 }),
          ),
        ),
        h(
          'div',
          { className: 'dsh-skin-body' },
          state.error !== null && h(
            'div',
            { className: 'dsh-skin-alert', role: 'alert' },
            h('span', { className: 'dsh-skin-alert-text' }, errorMessage(t, state.error)),
            state.imageStorageAvailable && h(
              'button',
              {
                type: 'button',
                className: 'dsh-skin-icon-btn',
                'aria-label': t('dismiss'),
                title: t('dismiss'),
                onClick: actions.clearError,
              },
              h(Icon, { name: 'close', size: 12 }),
            ),
          ),
          h(
            'div',
            { className: 'dsh-skin-enable' },
            h(
              'div',
              { className: 'dsh-skin-enable-copy' },
              h('div', { className: 'dsh-skin-enable-title' }, t('enable.label')),
              h('div', { className: 'dsh-skin-enable-desc' }, t('enable.description')),
            ),
            h(Switch, {
              checked: state.enabled,
              onChange: actions.setEnabled,
              label: t('enable.label'),
            }),
          ),
          h(
            'div',
            {
              className: 'dsh-skin-section',
              onPointerDownCapture: () => { pasteTargetRef.current = 'wallpaper' },
              onFocusCapture: () => { pasteTargetRef.current = 'wallpaper' },
            },
            h(
              'div',
              { className: 'dsh-skin-section-head' },
              h(
                'div',
                null,
                h('h3', { className: 'dsh-skin-section-title' }, t('wallpaper.title')),
                h('p', { className: 'dsh-skin-section-desc' }, t('wallpaper.description')),
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsh-skin-btn dsh-skin-btn-primary',
                  disabled: wallpaperUploadDisabled,
                  title: atLimit ? t('error.uploadLimit') : undefined,
                  onClick: () => { wallpaperInputRef.current?.click() },
                },
                h(Icon, { name: 'plus', size: 13 }),
                state.busy ? t('wallpaper.adding') : t('wallpaper.add'),
              ),
            ),
            h('input', {
              ref: wallpaperInputRef,
              type: 'file',
              accept: 'image/*',
              multiple: true,
              tabIndex: -1,
              style: { display: 'none' },
              onChange: onWallpaperFiles,
            }),
            renderPasteButton('wallpaper'),
            !state.ready && h('div', { className: 'dsh-skin-loading' }, t('loading.images')),
            state.ready && h(
              'div',
              { className: 'dsh-skin-grid' },
              state.images.map((image) => h(WallpaperTile, {
                key: image.id,
                image,
                active: image.id === state.wallpaper.currentId,
                confirming: confirmId === image.id,
                t,
                skin,
                onRemove: () => { removeWallpaperRequest(image) },
              })),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsh-skin-add-tile',
                  disabled: wallpaperUploadDisabled,
                  title: atLimit ? t('error.uploadLimit') : t('wallpaper.add'),
                  onClick: () => { wallpaperInputRef.current?.click() },
                },
                h(Icon, { name: 'plus', size: 18 }),
                h('span', null, state.busy ? t('wallpaper.adding') : t('wallpaper.add')),
              ),
            ),
            state.ready && !hasImages && h(
              'div',
              { className: 'dsh-skin-empty' },
              h('span', { className: 'dsh-skin-empty-icon', 'aria-hidden': true }, h(Icon, { name: 'image', size: 15 })),
              h('span', null, t('wallpaper.empty')),
            ),
            state.ready && hasImages && h(
              'div',
              { className: 'dsh-skin-actions' },
              h('span', { className: 'dsh-skin-hint' }, wallpaperSummary),
              h(
                'div',
                { className: 'dsh-skin-stepper' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsh-skin-btn dsh-skin-btn-quiet dsh-skin-btn-sm',
                    'aria-label': t('wallpaper.prev'),
                    title: t('wallpaper.prev'),
                    disabled: state.images.length < 2,
                    onClick: () => { actions.stepWallpaper(-1) },
                  },
                  h(Icon, { name: 'chevronLeft', size: 13 }),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsh-skin-btn dsh-skin-btn-quiet dsh-skin-btn-sm',
                    'aria-label': t('wallpaper.next'),
                    title: t('wallpaper.next'),
                    disabled: state.images.length < 2,
                    onClick: () => { actions.stepWallpaper(1) },
                  },
                  h(Icon, { name: 'chevronRight', size: 13 }),
                ),
              ),
            ),
            h(
              'div',
              { className: 'dsh-skin-inline' },
              h('label', { className: 'dsh-skin-field-head', htmlFor: 'dsh-skin-interval', style: { flex: 1 } }, t('wallpaper.interval')),
              h('input', {
                id: 'dsh-skin-interval',
                className: 'dsh-skin-number',
                type: 'number',
                min: unitSpec.min,
                max: unitSpec.max,
                step: 1,
                value: intervalDraft,
                disabled: intervalDisabled,
                'aria-label': t('wallpaper.interval'),
                onChange: (event) => { onIntervalDraft(event.target.value) },
                onBlur: commitInterval,
                onKeyDown: (event) => {
                  if (event.key === 'Enter') event.currentTarget.blur()
                },
              }),
              h(
                'select',
                {
                  className: 'dsh-skin-select',
                  value: intervalUnit,
                  disabled: intervalDisabled,
                  'aria-label': t('wallpaper.interval'),
                  onChange: (event) => { switchIntervalUnit(event.target.value) },
                },
                INTERVAL_UNITS.map(unit => h('option', { key: unit.id, value: unit.id }, t(unit.labelKey))),
              ),
            ),
            h(
              'div',
              { className: 'dsh-skin-field' },
              h(
                'div',
                { className: 'dsh-skin-field-head' },
                h('span', null, t('wallpaper.opacity')),
                h('span', { className: 'dsh-skin-field-value' }, formatPercent(state.wallpaper.opacity)),
              ),
              h('input', {
                className: 'dsh-skin-range',
                type: 'range',
                min: 0,
                max: 100,
                step: 1,
                value: Math.round(state.wallpaper.opacity * 100),
                'aria-label': t('wallpaper.opacity'),
                onChange: (event) => { actions.setWallpaperOpacity(Number(event.target.value) / 100) },
              }),
            ),
            h('p', { className: 'dsh-skin-hint' }, t('wallpaper.hint')),
          ),
          h(
            'div',
            {
              className: 'dsh-skin-section',
              onPointerDownCapture: () => { pasteTargetRef.current = 'sidebar' },
              onFocusCapture: () => { pasteTargetRef.current = 'sidebar' },
            },
            h(
              'div',
              null,
              h('h3', { className: 'dsh-skin-section-title' }, t('sidebar.title')),
              h('p', { className: 'dsh-skin-section-desc' }, t('sidebar.description')),
            ),
            renderPasteButton('sidebar'),
            h(
              'div',
              { className: 'dsh-skin-seg', role: 'group', 'aria-label': t('sidebar.modeLabel') },
              [
                ['default', 'sidebar.modeDefault'],
                ['glass', 'sidebar.modeGlass'],
                ['image', 'sidebar.modeImage'],
              ].map(([mode, key]) => h(
                'button',
                {
                  key: mode,
                  type: 'button',
                  className: 'dsh-skin-seg-btn',
                  'aria-pressed': state.sidebar.mode === mode,
                  onClick: () => { actions.setSidebarMode(mode) },
                },
                t(key),
              )),
            ),
            h('input', {
              ref: sidebarInputRef,
              type: 'file',
              accept: 'image/*',
              tabIndex: -1,
              style: { display: 'none' },
              onChange: onSidebarFiles,
            }),
            state.sidebar.mode === 'image' && (sidebarImage
              ? h(
                'div',
                { className: 'dsh-skin-side-preview' },
                h('img', { src: sidebarImage.url, alt: '', draggable: false }),
                h(
                  'div',
                  { className: 'dsh-skin-side-preview-meta' },
                  h('div', { className: 'dsh-skin-side-preview-name', title: sidebarImage.name }, sidebarImage.name),
                  h(
                    'div',
                    { className: 'dsh-skin-side-preview-actions' },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'dsh-skin-btn dsh-skin-btn-sm',
                        disabled: uploadDisabled,
                        onClick: () => { sidebarInputRef.current?.click() },
                      },
                      t('sidebar.imageReplace'),
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'dsh-skin-btn dsh-skin-btn-quiet dsh-skin-btn-sm',
                        onClick: removeSidebarImageRequest,
                      },
                      sidebarConfirming ? t('sidebar.imageConfirmRemove') : t('sidebar.imageRemove'),
                    ),
                  ),
                ),
              )
              : h(
                'div',
                { className: 'dsh-skin-side-empty' },
                h('span', null, t('sidebar.imageEmpty')),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'dsh-skin-btn dsh-skin-btn-sm',
                    disabled: uploadDisabled,
                    onClick: () => { sidebarInputRef.current?.click() },
                  },
                  state.busy ? t('wallpaper.adding') : t('sidebar.imageAdd'),
                ),
              )),
            state.sidebar.mode === 'image' && h('p', { className: 'dsh-skin-hint' }, t('sidebar.imageHint')),
            state.sidebar.mode === 'glass' && h(
              'div',
              { className: 'dsh-skin-field' },
              h(
                'div',
                { className: 'dsh-skin-field-head' },
                h('span', null, t('sidebar.glassBlur')),
                h('span', { className: 'dsh-skin-field-value' }, formatBlur(state.sidebar.glassBlur)),
              ),
              h('input', {
                className: 'dsh-skin-range',
                type: 'range',
                min: 0,
                max: 40,
                step: 1,
                value: state.sidebar.glassBlur,
                'aria-label': t('sidebar.glassBlur'),
                onChange: (event) => { actions.setGlassBlur(Number(event.target.value)) },
              }),
            ),
            state.sidebar.mode === 'glass' && h(
              'div',
              { className: 'dsh-skin-field' },
              h(
                'div',
                { className: 'dsh-skin-field-head' },
                h('span', null, t('sidebar.glassOpacity')),
                h('span', { className: 'dsh-skin-field-value' }, formatPercent(state.sidebar.glassOpacity)),
              ),
              h('input', {
                className: 'dsh-skin-range',
                type: 'range',
                min: 0,
                max: 100,
                step: 1,
                value: Math.round(state.sidebar.glassOpacity * 100),
                'aria-label': t('sidebar.glassOpacity'),
                onChange: (event) => { actions.setGlassOpacity(Number(event.target.value) / 100) },
              }),
            ),
            state.sidebar.mode === 'image' && sidebarImage && h(
              'div',
              { className: 'dsh-skin-field' },
              h(
                'div',
                { className: 'dsh-skin-field-head' },
                h('span', null, t('sidebar.imageOpacity')),
                h('span', { className: 'dsh-skin-field-value' }, formatPercent(state.sidebar.imageOpacity)),
              ),
              h('input', {
                className: 'dsh-skin-range',
                type: 'range',
                min: 0,
                max: 100,
                step: 1,
                value: Math.round(state.sidebar.imageOpacity * 100),
                'aria-label': t('sidebar.imageOpacity'),
                onChange: (event) => { actions.setImageOpacity(Number(event.target.value) / 100) },
              }),
            ),
            state.sidebar.mode === 'image' && sidebarImage && h(
              'div',
              { className: 'dsh-skin-field' },
              h(
                'div',
                { className: 'dsh-skin-field-head' },
                h('span', null, t('sidebar.imageBlur')),
                h('span', { className: 'dsh-skin-field-value' }, formatBlur(state.sidebar.imageBlur)),
              ),
              h('input', {
                className: 'dsh-skin-range',
                type: 'range',
                min: 0,
                max: 20,
                step: 1,
                value: state.sidebar.imageBlur,
                'aria-label': t('sidebar.imageBlur'),
                onChange: (event) => { actions.setImageBlur(Number(event.target.value)) },
              }),
            ),
          ),
          h(
            'div',
            { className: 'dsh-skin-section' },
            h(
              'div',
              null,
              h('h3', { className: 'dsh-skin-section-title' }, t('accent.title')),
              h('p', { className: 'dsh-skin-section-desc' }, t('accent.description')),
            ),
            h(
              'div',
              { className: 'dsh-skin-swatches' },
              ACCENT_PRESETS.map((preset) => h(
                'button',
                {
                  key: preset.id,
                  type: 'button',
                  className: 'dsh-skin-swatch',
                  style: { backgroundColor: preset.color },
                  'aria-label': t(`accent.preset.${preset.id}`),
                  title: t(`accent.preset.${preset.id}`),
                  'aria-pressed': activeAccent !== null && activeAccent === preset.color,
                  onClick: () => { actions.setAccent(preset.color) },
                },
              )),
            ),
            h(
              'div',
              { className: 'dsh-skin-color-row' },
              h(
                'label',
                { className: 'dsh-skin-color-label' },
                h('input', {
                  className: 'dsh-skin-color-input',
                  type: 'color',
                  value: activeAccent || '#4176e6',
                  'aria-label': t('accent.custom'),
                  onChange: (event) => { actions.setAccent(event.target.value) },
                }),
                h('span', null, t('accent.custom')),
                h('span', { className: 'dsh-skin-color-code' }, activeAccent ? activeAccent.toUpperCase() : t('accent.default')),
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'dsh-skin-btn dsh-skin-btn-quiet dsh-skin-btn-sm',
                  disabled: activeAccent === null,
                  onClick: () => { actions.setAccent(null) },
                },
                t('accent.reset'),
              ),
            ),
            h('p', { className: 'dsh-skin-hint' }, t('accent.note')),
          ),
        ),
        h(
          'div',
          { className: 'dsh-skin-foot' },
          h('span', {
            className: 'dsh-skin-foot-dot' + (state.unsaved ? ' dsh-skin-foot-dot-warn' : ''),
            'aria-hidden': true,
          }),
          state.unsaved ? t('panel.unsaved') : t('panel.autoSave'),
        ),
      )
    }

    function SkinOverlay({ skin, t, useDocumentPortal }) {
      const open = useSkinState(skin, selectOpen)
      const Portal = useDocumentPortal ? useDocumentPortal() : null

      React.useEffect(() => {
        if (!open) return undefined
        const onKeyDown = (event) => {
          if (event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey) return
          if (event.key !== 'Escape') return
          const active = document.activeElement
          const panel = active && typeof active.closest === 'function'
            ? active.closest('.dsh-skin-panel')
            : null
          if (panel === null) return
          event.preventDefault()
          event.stopPropagation()
          skin.actions.closePanel()
        }
        document.addEventListener('keydown', onKeyDown, true)
        return () => { document.removeEventListener('keydown', onKeyDown, true) }
      }, [open, skin])

      if (!open) return null
      const panel = h(SkinPanel, { skin, t })
      return Portal ? h(Portal, null, panel) : panel
    }

    // ---------------------------------------------------------------------
    // Plugin entry
    // ---------------------------------------------------------------------

    const inject = ['slots', 'locale', 'theme']

    function apply(ctx) {
      const store = createSkinStore()
      const t = ctx.locale.bind(NS)

      ctx.effect(() => installStyles(), 'dsh-skin-studio: global styles')
      ctx.effect(() => {
        const disposeZh = ctx.locale.register(NS, 'zh', LOCALES.zh)
        const disposeEn = ctx.locale.register(NS, 'en', LOCALES.en)
        return () => {
          disposeZh()
          disposeEn()
        }
      }, 'dsh-skin-studio: locale dictionaries')
      ctx.effect(() => {
        void store.init()
        return () => { store.dispose() }
      }, 'dsh-skin-studio: image library')
      ctx.effect(() => installRuntime(ctx, store), 'dsh-skin-studio: live runtime')

      ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register({
        name: 'sidebar.footer.action',
        id: 'dsh-skin-studio-open',
        order: 30,
        label: () => t('entry'),
        locale: NS,
        inject: () => ({ skin: store }),
      }, SkinSidebarButton))

      ctx.slots.inject('shell.overlay', () => ctx.slots.register({
        name: 'shell.overlay',
        id: 'dsh-skin-studio-panel',
        order: 50,
        locale: NS,
        inject: () => ({ skin: store }),
      }, SkinOverlay))
    }

    return {
      inject,
      apply,
      __test: {
        clampNumber,
        clampInt,
        isHexColor,
        parseHex,
        contrastRatio,
        createAccentTokens,
        neighborImageId,
        playlistTimerKey,
        intervalUnitSpec,
        intervalUnitFor,
        clampIntervalForUnit,
        imageExtensionForMime,
        imageMimeForFileName,
        normalizeClipboardFile,
        filesFromClipboardData,
        readClipboardImageFiles,
        pasteShortcutLabel,
        normalizePersisted,
        createDefaultState,
        serializeSettings,
        createSkinStore,
        locales: LOCALES,
        css: SKIN_CSS,
        errorKeys: ERROR_KEYS,
      },
    }
  },
})
