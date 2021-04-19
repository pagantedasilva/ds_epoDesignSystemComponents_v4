import React from 'react';
import { KeyboardShortcutState } from "../redux/types";
import keycode from 'keycode';
import { normalizeKeyName } from './normalizeKeycode';

export const InputCaptureKeyboardShortcut: React.FC<{
  state: KeyboardShortcutState;
  onComplete(newVal: string): void;
} & React.ComponentProps<'input'>> = ({ state, onComplete, ...rest }) => {
  const [value, setValue] = React.useState(state.keys || state.initialKeys);
  const [pressedKeycodes, setPressedKeycodes] = React.useState<Set<string>>(new Set());
  const pressedKeysToString = () => Array.from(pressedKeycodes).map(w => normalizeKeyName(w)).join('+');

  const getValue = () => {
    pressedKeycodes.delete('Tab');
    if (pressedKeycodes.size === 0) {
      return state.keys || state.initialKeys;
    }
    return pressedKeysToString();
  };

  function finish(initialKey: string) {
    onComplete(getValue());
    clear();
  }

  function clear() {
    setPressedKeycodes(new Set());
  }

  const onChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
  };

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
    console.log('event.keyCode', event.keyCode)
    console.log('keycode(event.keyCode)', keycode(event.keyCode));
    let keycodeValue = keycode(event.keyCode).toLowerCase();
    if (keycodeValue === 'left command' || keycodeValue === 'right command') {
      keycodeValue = 'meta';
    }

    if (keycodeValue === 'tab') {
      return;
    }

    if (keycodeValue === 'enter') {
      finish(state.initialKeys);
      return;
    }
    if (keycodeValue === 'escape') {
      clear();
      return;
    }

    if (keycodeValue === 'space') {
      return;
    }
    const newSet = new Set(Array.from([...pressedKeycodes.values(), keycodeValue]));
    setPressedKeycodes(newSet);
    setValue(getValue());
  };

  const onFocus: React.FocusEventHandler<HTMLInputElement> = (event) => {
    setPressedKeycodes(new Set());
    setValue('');
    event.target.setSelectionRange(0, event.target.value.length);
  };

  const onBlur: React.FocusEventHandler<HTMLInputElement> = (event) => {
    console.log('onBlur');
    onComplete(getValue());
  };

  return (
    <>
      <input
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        value={getValue()}
        onChange={onChange}
        style={{
          border: `1px solid ${state.hasConflicts ? 'red' : 'black'}`
        }}
        {...rest} />
    </>
  );

};
