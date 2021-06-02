import React from 'react';
import { KeyCaster } from '../components/KeyCaster';
import { State, Action, KeyboardShortcutDefinition } from './shortcuts-manager/redux/types';
import { keyboardShortcutReducer } from './shortcuts-manager/redux/reducer';
import { ShortcutsPanel } from './shortcuts-manager/ui/ShortcutsPanel';
import { SerializedState, serializeShortcuts } from './shortcuts-manager/utils/serializeShortcuts';
import { initializeStateFromDefinition } from './shortcuts-manager/redux/initializeStateFromDefinition';
import { usePersistOnLocalStorage } from './shortcuts-manager/hooks/usePersistentStorage';
import { ShortcutsSpotlight } from './shortcuts-manager/ui/ShortcutsSpotlight';

export const KeyboardShortcutsContext = React.createContext<
  {state: State; dispatch: React.Dispatch<Action>} | undefined
>(undefined);

export const KeyboardShortcutsProvider: React.FC<{
  allShortcuts: KeyboardShortcutDefinition[]
}> = ({ allShortcuts, children }) => {
  const [state, dispatch] = React.useReducer(keyboardShortcutReducer, initializeStateFromDefinition(allShortcuts));
  const value = {state, dispatch};

  usePersistOnLocalStorage<State, SerializedState>({
    key: 'EPO_SHORTCUTS',
    data: state,
    serialize: (d) => serializeShortcuts(d),
    onLoad: (d) => dispatch({ type: 'IMPORT_SHORTCUTS', payload: { contents: d } })
  })

  return (
    // @ts-ignore
    <KeyboardShortcutsContext.Provider value={value}>
      {children}
      <ShortcutsPanel />
      <ShortcutsSpotlight />
      <KeyCaster />      
    </KeyboardShortcutsContext.Provider>
  )
}

export function useKeyboardManagerState() {
  const context = React.useContext(KeyboardShortcutsContext);

  if (context === undefined) {
    throw new Error('useKeyboardShortcut must be used within a KeyboardShortcutsProvider')
  }

  return context;
}


