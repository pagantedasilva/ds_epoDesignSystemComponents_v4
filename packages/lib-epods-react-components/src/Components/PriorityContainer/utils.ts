import { PriorityContainerState } from "./types";

export function reducer(state: PriorityContainerState, action: any) {
  switch (action.type) {
    case 'move':
      const lastChild = state.children[state.children.length - 1];
      const children = state.children.slice(0, -1);
      return {
        ...state,
        children,
        dropdownItems: [lastChild, ...state.dropdownItems],
        ...(action.payload.lastItem && {
          lastItemWidth: [
            ...state.lastItemWidth,
            action.payload.lastItem.clientWidth,
          ],
        }),
      };
    case 'return':
      const [
        firstItemFromList,
        ...dropdownItems
      ] = state.dropdownItems;
      const [_, ...lastItemWidth] = state.lastItemWidth;
      return {
        children: [...state.children, firstItemFromList],
        dropdownItems,
        lastItemWidth,
      };
    default:
      return state;
  }
}