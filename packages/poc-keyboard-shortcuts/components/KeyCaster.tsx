import React, { useState, useEffect } from 'react'

// Taken from headlessio.dev website
// https://github.com/tailwindlabs/headlessui/blob/develop/packages/%40headlessui-react/pages/_app.tsx

enum KeyDisplayMac {
  ArrowUp = '↑',
  ArrowDown = '↓',
  ArrowLeft = '←',
  ArrowRight = '→',
  Home = '↖',
  End = '↘',
  Alt = '⌥',
  CapsLock = '⇪',
  Meta = '⌘',
  Shift = '⇧',
  Control = '⌃',
  Backspace = '⌫',
  Delete = '⌦',
  Enter = '↵',
  Escape = '⎋',
  Tab = '↹',
  PageUp = '⇞',
  PageDown = '⇟',
  ' ' = '␣',
}

enum KeyDisplayWindows {
  ArrowUp = '↑',
  ArrowDown = '↓',
  ArrowLeft = '←',
  ArrowRight = '→',
  Meta = 'Win',
  Control = 'Ctrl',
  Backspace = '⌫',
  Delete = 'Del',
  Escape = 'Esc',
  PageUp = 'PgUp',
  PageDown = 'PgDn',
  ' ' = '␣',
}

export function disposables() {
  let disposables: Function[] = []

  let api = {
    requestAnimationFrame(...args: Parameters<typeof requestAnimationFrame>) {
      let raf = requestAnimationFrame(...args)
      api.add(() => cancelAnimationFrame(raf))
    },

    nextFrame(...args: Parameters<typeof requestAnimationFrame>) {
      api.requestAnimationFrame(() => {
        api.requestAnimationFrame(...args)
      })
    },

    setTimeout(...args: Parameters<typeof setTimeout>) {
      let timer = setTimeout(...args)
      api.add(() => clearTimeout(timer))
    },

    add(cb: () => void) {
      disposables.push(cb)
    },

    dispose() {
      for (let dispose of disposables.splice(0)) {
        dispose()
      }
    },
  }

  return api
}


export function useDisposables() {
  // Using useState instead of useRef so that we can use the initializer function.
  let [d] = useState(disposables)
  useEffect(() => () => d.dispose(), [d])
  return d
}

function tap<T>(value: T, cb: (value: T) => void) {
  cb(value)
  return value
}

function useKeyDisplay(): Record<string, string> {
  let [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return KeyDisplayWindows;
  let isMac = navigator.userAgent.indexOf('Mac OS X') !== -1
  return isMac ? KeyDisplayMac : KeyDisplayWindows
}

export function KeyCaster() {
  let [keys, setKeys] = useState<string[]>([])
  let d = useDisposables()
  let KeyDisplay = useKeyDisplay()

  useEffect(() => {
    function handler(event: KeyboardEvent) {
      const currentKey = event.shiftKey && event.key !== 'Shift'
        ? (KeyDisplay[`Shift${event.key}`] ?? event.key)
        : (KeyDisplay[event.key] ?? event.key)
      ;
      setKeys((current) => {
        return [
          currentKey,
          ...current,
        ];
      })
      d.setTimeout(() => setKeys(current => tap(current.slice(), clone => clone.pop())), 700)
    }

    window.addEventListener('keydown', handler, true)
    return () => window.removeEventListener('keydown', handler, true)
  }, [d, KeyDisplay])

  if (keys.length <= 0) return null

  return (
    <div className="fixed z-50 px-4 py-2 overflow-hidden text-2xl tracking-wide text-blue-100 bg-blue-800 rounded-md shadow cursor-default pointer-events-none select-none left-4 bottom-4">
      {keys
        .slice()
        .reverse()
        .join(' ')}
    </div>
  )
}
