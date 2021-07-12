import { State } from "../redux/types";


export type SerializedState = Record<string, SerializedItem>;
type SerializedItem = { isActive: boolean; keys: string; };
export function serializeShortcuts(state: State): SerializedState {
  return Object
    .keys(state.shortcuts)
    .reduce((acc, cur) => ({
      ...acc,
      [cur]: {
        keys: state.shortcuts[cur].keys,
        isActive: state.shortcuts[cur].isActive
      }
    }), {});
}
