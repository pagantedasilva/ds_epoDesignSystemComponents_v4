import { updateShortcutsConflicts, getConflicts } from "./utils";
import { State, Action } from "./types";

export function keyboardShortcutReducer(state: State, action: Action): State {
  console.log('action.type', action.type);
  switch (action.type) {
    case 'DESACTIVATE_SHORTCUT_BY_ID': {
      const { id } = action.payload;
      return {
        ...state,
        shortcuts: {
          ...state.shortcuts,
          [id]: {
            ...state.shortcuts[id],
            isActive: false
          }
        }
      };
    }
    case 'ADD_HANDLER': {
      const { id, handler } = action.payload;
      return {
        ...state,
        shortcuts: {
          ...state.shortcuts,
          [id]: {
            ...state.shortcuts[id],
            handler
          }
        }
      }
    }
    case 'TOGGLE_IS_ACTIVE': {
      const { id } = action.payload;
      return {
        ...state,
        shortcuts: {
          ...state.shortcuts,
          [id]: {
            ...state.shortcuts[id],
            isActive: !state.shortcuts[id].isActive
          }
        }
      };
    }
    case 'SET_IS_IN_PAGE': {
      const { id, isInPage } = action.payload;
      return {
        ...state,
        shortcuts: {
          ...state.shortcuts,
          [id]: {
            ...state.shortcuts[id],
            isInPage: isInPage
          }
        }
      };
    }
    case 'SET_SHORTCUT_KEYS': {
      const { id, keys } = action.payload;

      const shortcuts = updateShortcutsConflicts({
        ...state.shortcuts,
        [id]: {
          ...state.shortcuts[id],
          keys,
          hasConflicts: false
        }
      });
      const conflicts = getConflicts(shortcuts);
      return {
        ...state,
        shortcuts,
        conflicts,
      };
    }
    case 'RESET_SHORTCUT_KEYS': {
      const { id } = action.payload;
      const shortcuts = updateShortcutsConflicts({
        ...state.shortcuts,
        [id]: {
          ...state.shortcuts[id],
          keys: state.shortcuts[id].initialKeys
        }
      });
      return {
        ...state,
        shortcuts,
        conflicts: getConflicts(shortcuts),
      };
    }
    case 'IMPORT_SHORTCUTS': {
      const { contents } = action.payload;
      const shortcuts = updateShortcutsConflicts({
        ...state.shortcuts,
        ...(Object.keys(contents)
          .reduce((acc, cur) => {
            if (!state.shortcuts[cur]) {
              // shortcut doesn't exist
              return acc;
            }

            return {
              ...acc,
              [cur]: {
                ...state.shortcuts[cur],
                ...contents[cur],
              }
            };
          }, {})
        )
      });
      return {
        ...state,
        shortcuts,
        conflicts: getConflicts(shortcuts),
      };
    }
    case 'SET_SHORTCUT_PANEL_STATE': {
      const { isOpened  } = action.payload;
      return {
        ...state,
        panelOpened: isOpened
      };
    }
    default: {
      throw new Error(`Unhandled action type: ${JSON.stringify(action, null, 2)}`);
    }
  }
}
