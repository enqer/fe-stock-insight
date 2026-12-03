const isMac = /Mac|iPhone|iPad/.test(navigator.userAgent)

const MODIFIER_KEY = isMac ? '⌘' : 'Ctrl+'

export const shortcutLabel = (key: string) => `${MODIFIER_KEY}${key.toUpperCase()}`
