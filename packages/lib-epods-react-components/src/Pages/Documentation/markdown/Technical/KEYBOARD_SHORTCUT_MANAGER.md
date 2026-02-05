# Keyboard shortcuts manager

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [Setup](#setup)
  - [Shortcut definitions](#shortcut-definitions)
- [API reference](#api-reference)
  - [KeyboardShortcutsProvider](#keyboardshortcutsprovider)
  - [useKeyboardShortcut hook](#usekeyboardshortcut-hook)
- [Shortcut management](#shortcut-management)
  - [Predefined shortcuts](#predefined-shortcuts)
  - [Storage behaviour](#storage-behaviour)
  - [Workspace isolation](#workspace-isolation)
  - [How it works](#how-it-works)
- [External dependencies](#external-dependencies)

---

## Overview

The **keyboard shortcut manager** component provides a centralised system for registering, managing and dispatching keyboard shortcuts throughout a React application. Built on React Context API, it offers a global state management solution that persists user preferences to `localStorage`.

### Library distribution

This component is published as part of the **@epo/epods-react-components** npm package and is available for use in any EPO React project.
The library exports:

| Export                       | Type      | Description                                                                      |
| ---------------------------- | --------- | -------------------------------------------------------------------------------- |
| `KeyboardShortcutsProvider`  | Component | Context provider for keyboard shortcuts, toggles Drawer UI, updates localStorage |
| `useKeyboardShortcut`        | Hook      | Attaches handlers to shortcuts by ID                                             |
| `KeyboardShortcutDefinition` | Type      | Defines shortcut type                                                            |

---

## Features

| Feature                       | Description                                                                        |
| ----------------------------- | ---------------------------------------------------------------------------------- |
| **Global context**            | Centralised shortcut management accessible from any component, uses global context |
| **Persistent storage**        | Automatic `localStorage` sync with workspace isolation                             |
| **useKeyboardShortcuts hook** | To attach custom handler functions to shortcuts by ID                              |
| **Focus scoping**             | Define focus boundaries for shortcut activation                                    |

---

## Setup

For detailed setup instructions, including provider configuration and hook imports, see the **[Keyboard shortcuts tutorial](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Lib/KeyboardShortcuts/how-to-use.md)**.

---

### Shortcut definitions

For details of shortcuts interface please refer to **[ALL_SHORTCUTS](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Lib/KeyboardShortcuts/example-shortcuts.ts)** and **type KeyboardShortcutDefinition**.

---

## API reference

### KeyboardShortcutsProvider

| Prop                      | Type                           | Required | Default | Description                                                                                            |
| ------------------------- | ------------------------------ | -------- | ------- | ------------------------------------------------------------------------------------------------------ |
| `id`                      | `string`                       | No       | —       | Unique identifier for the keyboard shortcuts instance                                                  |
| `allShortcuts`            | `KeyboardShortcutDefinition[]` | Yes      | —       | Array of shortcut configuration objects to be managed by the component                                 |
| `disableSpotlight`        | `boolean`                      | No       | `true`  | Manages the spotlight search overlay feature                                                           |
| `context`                 | `'root' \| 'child'`            | No       | -       | Provides context to establish communication between child and parents and sync states - MFEs specific  |
| `disableDefault`          | `boolean`                      | No       | `true`  | Invokes `preventDefault()` on keyboard events to suppress default browser behaviour when set to `true` |
| `children`                | `ReactNode`                    | No       | —       | Child components that will have access to the context                                                  |
| `mfeConfigUrls`           | `string[]`                     | No       | —       | Array of URLs for fetching dynamic shortcut configurations specific for MFEs                           |
| `viewMode`                | `'read \| 'update'`            | No       | —       | Controls the display mode of the shortcuts UI                                                          |
| `offset`                  | `string`                       | No       | —       | Positioning offset for the shortcuts UI component                                                      |
| `workspace`               | `string`                       | No       | —       | Unique identifier for `localStorage` namespace isolation                                               |
| `title`                   | `React.ReactNode`              | No       | —       | Custom component for the keyboard shortcuts panel                                                      |
| `enableSearch`            | `boolean`                      | No       | `false` | Enables search functionality within the shortcut actions                                               |
| `enableShortcutsActions`  | `boolean`                      | No       | `false` | Enables action buttons and controls for shortcuts (Print/Reset All)                                    |
| `disableKSInternalDrawer` | `boolean`                      | No       | `false` | Disables the built-in keyboard shortcuts drawer component when set to `true`                           |

---

### useKeyboardShortcut hook

useKeyboardShortcut is a custom hook designed to attach handler functions to shortcuts by ID. This hook provides the primary mechanism for binding executable logic to keyboard shortcuts.

The **purpose** of the hook is to attach custom handlers to the shortcuts defined in the `KeyboardShortcutsProvider`. The hook relies on `KeyboardShortcutsContext` (React Context) to access all shortcut states.

#### Parameters

| Parameter        | Type                           | Required | Description                                                                                                                        |
| ---------------- | ------------------------------ | -------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `id`             | `string`                       | Yes      | The unique identifier of the shortcut (must match an ID defined in the `shortcuts` prop of the provider)                           |
| `handler`        | `() => void`                   | Yes      | Callback function to execute when the shortcut is triggered                                                                        |
| `focusedScope`   | `React.RefObject<HTMLElement>` | No       | A ref pointing to a DOM element that defines the focus boundary. The shortcut will only trigger when focus is within this element. |
| `disableDefault` | `boolean`                      | No       | If `true`, calls `preventDefault()` on the keyboard event to suppress default browser behaviour                                    |
| `deps`           | `Array`                        | No       | Defines the array of function handler dependencies (similar to the `useEffect` hook) for performance                               |

#### Usage

The hook is used on project component level where action needs to be triggered.

```jsx
import { useKeyboardShortcut } from '@epo/epods-react-components/lib/Lib/KeyboardShortcuts/hooks/useKeyboardShortcut';

// Basic usage - attach handler to 'toggle user list' shortcut
const { trigger } = useKeyboardShortcut({
  id: 'TOGGLE_USERS_LIST',
  handler: () => userListDialog.open(),
});
```

#### Focus scope

The `focusedScope` parameter allows to restrict shortcut activation to specific areas of the UI.
It only triggers the handler when the currently focused element is within the designated focusedScope container, enabling component-scoped shortcuts.

---

## Shortcut management

### Predefined shortcuts

The **KeyboardShortcutsProvider** includes a set of predefined shortcuts (`SHORTCUT_MANAGER_SHORTCUTS`) that are automatically available:

| ID                            | Type                         | Description                                                                        |
| ----------------------------- | ---------------------------- | ---------------------------------------------------------------------------------- |
| `SHORTCUT_DRAWER_SHORTCUT`    | `KeyboardShortcutDefinition` | To open/close drawer window (action attached directly in KeyboardShortcutProvider) |
| `SHORTCUT_SPOTLIGHT_SHORTCUT` | `KeyboardShortcutDefinition` | To toggle spotlight controller                                                     |
| `SHORTCUT_VOICE_SHORTCUT`     | `KeyboardShortcutDefinition` | To start/stop voice recognition                                                    |

For current list of predifed shortcuts and all configuration refer to **[SHORTUCTS LIST](https://git.epo.org/design-system/ds_epoDesignSystemComponents_v4/blob/develop/packages/lib-epods-react-components/src/Lib/KeyboardShortcuts/shortcuts.ts)**.

> **Note**: these predefined shortcuts are merged with any shortcuts provided via the `allShortcuts` prop.

### Storage behaviour

The component uses `localStorage` for persistent storage of keyboard shortcuts.

All keyboard shortcuts provided via the `allShortcuts` prop to the `KeyboardShortcutsProvider` and predefined `SHORTCUT_MANAGER_SHORTCUTS` are automatically saved to `localStorage` every time when list of shortcuts is changed.

Key in localStorage is dynamically built based on provided prop `workspace`, e.g `EPO_'+workspace+'_KEYBOARD_SHORTCUTS_STATE`.

| Source                       | Stored in localStorage | Description                                                                 |
| ---------------------------- | ---------------------- | --------------------------------------------------------------------------- |
| `allShortcuts`               | Yes                    | All shortcuts passed to the component                                       |
| `SHORTCUT_MANAGER_SHORTCUTS` | Yes                    | Built-in shortcuts defined within the `KeyboardShortcutsProvider` itself    |
| MFE shortcuts                | Yes                    | Shortcuts fetched via `mfeConfigUrls` (dispatched as `ADD_CHILD_SHORTCUTS`) |

### Workspace isolation

The `workspace` prop enables multiple independent shortcut configurations to be saved in `localStorage` within the same domain:

```jsx
// Stored as: keyboard-shortcuts-editor
<KeyboardShortcutsProvider workspace="EDITOR" allShortcuts={editorShortcuts}>
  <EditorApp />
</KeyboardShortcutsProvider>
```

As a result, `editorShortcuts` will be saved in localStorage under key `EPO_EDITOR_KEYBOARD_SHORTCUTS_STATE`.

### How it works

```
╔══════════════════════════════════════════════════════════════════════════════╗
║                         localStorage Integration                             ║
╠══════════════════════════════════════════════════════════════════════════════╣
║                                                                              ║
║  ┌─────────────────────────────────────────────────────────────────────────┐ ║
║  │ INITIALIZATION (READ)                                                   │ ║
║  │                                                                         │ ║
║  │   ┌──────────────┐       ┌──────────────┐       ┌────────────────────┐  │ ║
║  │   │  Component   │──────▶│   Reducer    │──────▶│ localStorage      │  │ ║
║  │   │    Mount     │       │  (init state)│       │   .getItem()       │  │ ║
║  │   └──────────────┘       └──────────────┘       │ (workspace-scoped) │  │ ║
║  │                                                 └────────────────────┘  │ ║
║  └─────────────────────────────────────────────────────────────────────────┘ ║
║                                                                              ║
║  ┌─────────────────────────────────────────────────────────────────────────┐ ║
║  │ PERSISTENCE (WRITE)                                                     │ ║
║  │                                                                         │ ║
║  │   ┌──────────────┐       ┌──────────────┐       ┌────────────────────┐  │ ║
║  │   │    State     │──────▶│  useEffect   │──────▶│ localStorage      │  │ ║
║  │   │    Change    │       │   (state)    │       │   .setItem()       │  │ ║
║  │   └──────────────┘       └──────────────┘       │ (workspace-scoped) │  │ ║
║  │                                                 └────────────────────┘  │ ║
║  └─────────────────────────────────────────────────────────────────────────┘ ║
║                                                                              ║
╚══════════════════════════════════════════════════════════════════════════════╝

```

---

## External dependencies

| Package          |  Version  | Description                           |  License   |
| :--------------- | :-------: | :------------------------------------ | :--------: |
| `react-to-print` | `2.14.15` | Print React components to PDF/printer |    MIT     |
| `fuse.js`        |  `7.0.0`  | Lightweight fuzzy-search library      | Apache-2.0 |

---
