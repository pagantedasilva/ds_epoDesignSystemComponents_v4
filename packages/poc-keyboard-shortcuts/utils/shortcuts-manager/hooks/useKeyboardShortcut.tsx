import React from 'react';
import { useHotkeys } from 'react-hotkeys-hook';
import { KeyboardShortcutsContext } from '../../hotkeys-provider';

type UseKeyboardShortcutConfig = {
  id: string;
  handler?: Function;
  deps?: any[];
};
type UseKeyboardShortcutReturnedValue = {
  keys: string;
  isActive: boolean;
  trigger: Function;
};

export function useKeyboardShortcut({
  id,
  handler,
  deps = [],
}: UseKeyboardShortcutConfig): UseKeyboardShortcutReturnedValue {
  const context = React.useContext(KeyboardShortcutsContext);

  if (context === undefined) {
    throw new Error('useKeyboardShortcut must be used within a KeyboardShortcutsProvider');
  }             

  const { state, dispatch } = context;
  const { shortcuts } = state;

  const shortcutState = shortcuts[id];

  if (!shortcutState) {
    throw new Error(`shortcut ${id} is being used with useKeyboardShortcut, but it isn't defineds in KeyboardShortcutsProvider.`);
  }

  React.useEffect(() => {
    dispatch({ type: 'SET_IS_IN_PAGE', payload: { id: shortcutState.id, isInPage: true } });
    if (handler) {
      dispatch({ type: 'ADD_HANDLER', payload: { id: shortcutState.id, handler } });
    }
    return () => {
      dispatch({ type: 'SET_IS_IN_PAGE', payload: { id: shortcutState.id, isInPage: false } });
    };
  }, []);

  if (handler) {
    useHotkeys(
      shortcutState.keys,
      () => handler(),
      {
        enabled: shortcutState.isActive,
        // @ts-ignore
        enableOnTags: shortcutState.triggersInInputs || shortcutState.triggersInTextareas
          ? (
            []
              // @ts-ignore
              .concat(shortcutState.triggersInInputs ? ['INPUT'] : [])
              // @ts-ignore
              .concat(shortcutState.triggersInTextareas ? ['TEXTAREA'] : [])
            ) as string[]
          : undefined
      },
      [...deps, shortcutState.isActive]
    );
  }


  const noop = () => {};
  return {
    keys: shortcutState.keys,
    isActive: shortcutState.isActive,
    trigger: shortcutState.isActive ? shortcutState.handler ?? noop : noop
  } as UseKeyboardShortcutReturnedValue;
}