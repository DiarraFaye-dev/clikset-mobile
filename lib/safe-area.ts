// No RN SafeAreaProvider on the web: iOS/Android PWAs expose the notch/home-indicator
// insets as CSS env() variables (active once viewport-fit=cover is set, see app/layout.tsx).
export function safeTop(px = 0) {
  return `calc(${px}px + env(safe-area-inset-top, 0px))`;
}

export function safeBottom(px = 0) {
  return `calc(${px}px + env(safe-area-inset-bottom, 0px))`;
}
