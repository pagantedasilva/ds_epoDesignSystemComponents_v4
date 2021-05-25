import { State, Action, ConflictKeys } from "./types";

export function getPotencialConflict(state: State, id: string, newKeys?: string) {
  const toCompare = state.shortcuts[id];

  // early exits

  // if we're checking by changing active, skip if we're changing to inactive
  if (!newKeys && toCompare.isActive) {
    return null;
  } else if (newKeys && !toCompare.isActive) {
    // if we're checking by changing keyboard, only check if we're changing an
    // active keyboard
    return null;
  }
  debugger;
  // const keysToCompre = newKeys ?? toCompare?.keys;
  const potencialConflict = Object.keys(state.shortcuts)
    .find((currentId) => {
      if (currentId === id) {
        return false;
      }
      const current = state.shortcuts[currentId];
      // check conflict by changing keys
      if (newKeys) {
        
        if (current.isActive && current.keys === newKeys) {
          return true;
        } else {
          return false;
        }
      } else {
        // check conflict by activating shortcut

        if (toCompare.keys === current.keys && current.isActive) {
          return true;
        } else {
          return false;
        }

      }




      
    });  
  return potencialConflict ?? null;
}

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

      return {
        ...state,
        shortcuts: {
          ...state.shortcuts,
          [id]: {
            ...state.shortcuts[id],
            keys,
          },
        }
      };
    }
    case 'RESET_SHORTCUT_KEYS': {
      const { id } = action.payload;
      return {
        ...state,
        shortcuts: {
          ...state.shortcuts,
          [id]: {
            ...state.shortcuts[id],
            keys: state.shortcuts[id].initialKeys
          }
        },
      };
    }
    case 'IMPORT_SHORTCUTS': {
      const { contents } = action.payload;
      
      return {
        ...state,
        shortcuts: {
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
        },
      };
    }
    case 'SET_SHORTCUT_PANEL_STATE': {
      const { isOpened  } = action.payload;
      return {
        ...state,
        panelOpened: isOpened
      };
    }
    case 'OVERRIDE_CONNFLICT': {
      const { type } = action.payload;

      if (type === 'KEYS') {
        const { conflictingKey, keys, id } = action.payload as ConflictKeys;
        return {
          ...state,
          shortcuts: {
            ...state.shortcuts,
            [id]: {
              ...state.shortcuts[id],
              keys
            },
            [conflictingKey]: {
              ...state.shortcuts[conflictingKey],
              isActive: false
            }
          } 
        }
      } else {
        const { conflictingKey, id } = action.payload;
        return {
          ...state,
          shortcuts: {
            ...state.shortcuts,
            [id]: {
              ...state.shortcuts[id],
              isActive: true,
            },
            [conflictingKey]: {
              ...state.shortcuts[conflictingKey],
              isActive: false
            }
          } 
        }
      }



      
    }
    default: {
      throw new Error(`Unhandled action type: ${JSON.stringify(action, null, 2)}`);
    }
  }
}
