export default function sanitizeEvent (event) {
  // remove sensitive event fields
  const { preventDefault, stopPropagation, nativeEvent, isDefaultPrevented, isPropagationStopped, target, bubbles, cancelable, view, ...cleanEvent } = event;
  
  return cleanEvent ?? {};
}