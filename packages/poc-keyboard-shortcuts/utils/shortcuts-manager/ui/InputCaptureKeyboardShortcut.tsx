import React from 'react';
import { KeyboardShortcutState } from "../redux/types";
import keycode from 'keycode';
import { normalizeKeyName } from './normalizeKeycode';

function removeKeyFromObject(obj: Record<any, any>, val: string) {
  const { [val]: _, ...rest} = obj;
  return rest
}

function getNormalizedKeycode(event: React.KeyboardEvent<any>) {
  let keycodeValue = keycode(event.keyCode).toLowerCase();
  if (keycodeValue === 'left command' || keycodeValue === 'right command') {
    keycodeValue = 'meta';
  }

  return keycodeValue;
}

export const InputCaptureKeyboardShortcut: React.FC<{
  state: KeyboardShortcutState;
  onComplete(newVal: string): void;
} & React.ComponentProps<'input'>> = ({ state, onComplete, ...rest }) => {
  const [isRecording, setIsRecording] = React.useState(false);
  const [pressedKeycodes, setPressedKeycodes] = React.useState<Record<string, true>>({});
  const [currentlyPressedKeycodes, setCurrentlyPressedKeycodes] = React.useState<Record<string, true>>({});
  const pressedKeysToString = (map: Record<string, true>) => Object.keys(map).map(w => normalizeKeyName(w)).join('+');

  

  React.useEffect(() => {
    console.log('current: ', currentlyPressedKeycodes)
  }, [currentlyPressedKeycodes])
  React.useEffect(() => {
    console.log('all: ', pressedKeysToString(pressedKeycodes))
  }, [pressedKeycodes])

  const onKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
    // prevent keyboard shortcuts from happening while recording...
    event.stopPropagation();
    setIsRecording(true);
    const keycodeValue = getNormalizedKeycode(event);

    if (keycodeValue === 'Tab') {
      return;
    }

    // console.log('onKeyDown (before)', keycodeValue, currentlyPressedKeycodes)
    setPressedKeycodes({
      ...pressedKeycodes,
      [keycodeValue]: true
    });
    setCurrentlyPressedKeycodes(
      {
        ...currentlyPressedKeycodes,
        [keycodeValue]: true
      }
    );
  };

  const onFocus: React.FocusEventHandler<HTMLInputElement> = (event) => {
    setIsRecording(true);
    setCurrentlyPressedKeycodes({});
    setPressedKeycodes({});
    // select whole text
    event.target.setSelectionRange(0, event.target.value.length);
  };

  const onBlur: React.FocusEventHandler<HTMLInputElement> = (_event) => {
    setIsRecording(false);
  };

  function pressedAtLeastOneNonMetaKey() {
    return Object.keys(pressedKeycodes)
    .some(keycode => {
      // if we find a non-modifier key, then it is valid
      return !['meta', 'ctrl', 'alt', 'shift'].includes(keycode)
    })
  }

  // function pressedNoMoreThanOneNonMetaKey() {
  //   return Object.keys(pressedKeycodes)
  //     .filter(keycode => {
  //       // if we find a non-modifier key, then it is valid
  //       return !['meta', 'ctrl', 'alt', 'shift'].includes(keycode)
  //     })
  //     .length !== 2;
  // }

  const onKeyUp: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
    const keycodeValue = getNormalizedKeycode(event);
    // finished
    if (Object.keys(currentlyPressedKeycodes).length === 1) {
      // console.log('about to remove last finger');
      // do we have a valid shortcut?
      const isValid = 
        pressedAtLeastOneNonMetaKey()
          // && pressedNoMoreThanOneNonMetaKey()
        ;
      if (isValid) {
        // console.log('is valid: finish');
        onComplete(pressedKeysToString(pressedKeycodes));
        setCurrentlyPressedKeycodes({});
        setPressedKeycodes({});
        setIsRecording(false);
        return;
        // finish
      } else {
        // console.log('is not valid: reset');
        setCurrentlyPressedKeycodes({});
        setPressedKeycodes({});
        return;
      }
    }

    setCurrentlyPressedKeycodes(
      removeKeyFromObject(currentlyPressedKeycodes, keycodeValue)
    );
  }

  return (
    <>
      <input
        onFocus={onFocus}
        onBlur={onBlur}
        onKeyDown={onKeyDown}
        onKeyUp={onKeyUp}
        value={isRecording ? '' : state.keys}
        placeholder={'Recording'}
        {...rest} />

    </>
  );

};
