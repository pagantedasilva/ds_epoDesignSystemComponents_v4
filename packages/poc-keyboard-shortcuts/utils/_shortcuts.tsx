
import {
  KeyMap,
  GlobalHotKeys,
  HotKeys,
  ExtendedKeyMapOptions,
  KeyMapOptions
} from 'react-hotkeys';
import React, { useCallback, useReducer, createContext, useContext, useEffect } from 'react';

export enum ShortcutName {
  KeyboardShortcuts = "KeyboardShortcuts"
}

type EventDefinition = KeyMapOptions | ExtendedKeyMapOptions;

export const keyMap: KeyMap = {
  [ShortcutName.KeyboardShortcuts as string]: {
    sequence: "cmd+/",
    name: "Keyboard shortcuts",
    description: "show/hide available keyboard shortcuts",
  },
};

const DUMMY_STATE = { state: {}, dispatch: () => ({}) }
const ShortcutsContext = createContext<{
  state: {
    [key in string]: {
      definition: EventDefinition,
      handler: Function,
    }
  },
  dispatch: React.Dispatch<ShortcutsAction>
}>(DUMMY_STATE);

type ShortcutsAction =
  {
    type: 'add-shortcut',
    payload: {
      name: string,
      definition: EventDefinition,
      handler: Function,
    }
  }
function shortcutsReducer(state: KeyMap, action: ShortcutsAction) {
  switch (action.type) {
    case 'add-shortcut': {
      
      const { name, definition, handler } = action.payload;
      return {
        ...state,
        [name]: {
          definition,
          handler
        }
      }
    }
    default: {
      return state;
      throw new Error(`Unhandled action type: ${action.type}`)
    }
  }
}

export const ShortcutsProvider: React.FC = ({ children }) => {

	const [state, dispatch] = useReducer(shortcutsReducer, DUMMY_STATE);
	
	// NOTE: you *might* need to memoize this value
	// Learn more in http://kcd.im/optimize-context
	const value = {state, dispatch};
	const definitions = Object.keys(state).reduce((acc, cur) => ({
    ...acc,
    [cur]: state[cur].definition
	}), {});
	
	const handlers = Object.keys(state).reduce((acc, cur) => ({
    ...acc,
    [cur]: state[cur].handler
	}), {});
	
	return (
    <ShortcutsContext.Provider value={value}>
      <HotKeys
        keyMap={definitions}
        // handlers={handlers}
        allowChanges

        className='bg-red-100 outline-none'>
        <pre>{JSON.stringify({ state }, null, 2)}</pre>
        {children}
      </HotKeys>
    </ShortcutsContext.Provider>
	)
}

export function useShortcut(props: { name: string } & EventDefinition & { handler: Function }) {
  const context = useContext(ShortcutsContext)
  if (context === undefined) {
    throw new Error('useShortcut must be used within a ShortcutsProvider')
  }

  const { name, handler, ...rest } = props;

  useEffect(() => {
    context.dispatch({ type: 'add-shortcut', payload: {
      name,
      handler,
      definition: rest
    } });
  }, []);
}
