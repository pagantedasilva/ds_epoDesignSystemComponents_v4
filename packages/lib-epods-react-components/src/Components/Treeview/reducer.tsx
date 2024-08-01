import { Dispatch, ReducerAction, ReducerState, useEffect, useReducer } from 'react';
import { treeTypes } from './types';
import { difference, focusRef, isBranchNode, propagateSelectChange, symmetricDifference, usePrevious } from './utils';

export type actionType = {
  keepFocus?: boolean;
  NotUserAction?: boolean;
  NotUserActions?: boolean;
  select?: boolean;
  ids?: Array<string | undefined>;
  id?: string;
  lastInteractedWith?: string;
  type?: (typeof treeTypes)[keyof typeof treeTypes];
  multiSelect?: boolean;
};

export type stateType = {
  expandedIds: Set<string | undefined>;
  disabledIds: Set<string | undefined>;
  halfSelectedIds: Set<string | undefined>;
  selectedIds: Set<string | undefined>;
  tabbableId?: string;
  lastUserSelect?: string;
  isFocused: boolean;
  lastAction?: string;
  lastInteractedWith?: string;
};

const collapseReduce = (state: stateType, action: actionType): stateType & actionType => {
  const expandedIds = new Set(state.expandedIds);
  expandedIds.delete(action.id);
  return {
    ...state,
    expandedIds,
    tabbableId: action.id,
    isFocused: true,
    lastAction: action.type,
    lastInteractedWith: action.lastInteractedWith,
  };
};

const collapseManyReduce = (state: stateType, action: actionType): stateType & actionType => {
  const expandedIds = new Set(state.expandedIds);
  for (const id of action.ids || []) {
    expandedIds.delete(id);
  }
  return {
    ...state,
    expandedIds,
    lastAction: action.type,
    lastInteractedWith: action.lastInteractedWith,
  };
};

const expandReduce = (state: stateType, action: actionType): stateType & actionType => {
  const expandedIds = new Set(state.expandedIds);
  expandedIds.add(action.id);
  return {
    ...state,
    expandedIds,
    tabbableId: action.id,
    isFocused: true,
    lastAction: action.type,
    lastInteractedWith: action.lastInteractedWith,
  };
};

const expandManyReduce = (state: stateType, action: actionType): stateType & actionType => {
  const expandedIds = new Set([...state.expandedIds, ...(action.ids || [])]);
  return {
    ...state,
    expandedIds,
    lastAction: action.type,
    lastInteractedWith: action.lastInteractedWith,
  };
};

const toggleReduce = (state: stateType, action: actionType): stateType & actionType => {
  const expandedIds = new Set(state.expandedIds);
  if (state.expandedIds.has(action.id)) expandedIds.delete(action.id);
  else expandedIds.add(action.id);
  return {
    ...state,
    expandedIds,
    tabbableId: action.id,
    isFocused: true,
    lastAction: action.type,
    lastInteractedWith: action.lastInteractedWith,
  };
};

const halfSelectReduce = (state: stateType, action: actionType): stateType & actionType => {
  if (state.disabledIds.has(action.id)) return state;
  const halfSelectedIds = new Set(state.halfSelectedIds);
  const selectedIds = new Set(state.selectedIds);
  halfSelectedIds.add(action.id);
  selectedIds.delete(action.id);
  return {
    ...state,
    selectedIds,
    halfSelectedIds,
    lastAction: action.type,
    lastInteractedWith: action.lastInteractedWith,
  };
};

const selectReduce = (state: stateType, action: actionType): stateType & actionType => {
  if (state.disabledIds.has(action.id)) return state;
  let selectedIds;
  if (action.multiSelect) {
    selectedIds = new Set(state.selectedIds);
    selectedIds.add(action.id);
  } else {
    selectedIds = new Set();
    selectedIds.add(action.id);
  }

  const halfSelectedIds = new Set(state.halfSelectedIds);
  halfSelectedIds.delete(action.id);
  return {
    ...state,
    selectedIds,
    halfSelectedIds,
    tabbableId: action.keepFocus ? state.tabbableId : action.id,
    isFocused: true,
    lastUserSelect: action.NotUserAction ? state.lastUserSelect : action.id,
    lastAction: action.type,
    lastInteractedWith: action.lastInteractedWith,
  };
};

const deselectReduce = (state: stateType, action: actionType): stateType & actionType => {
  if (state.disabledIds.has(action.id)) return state;
  let selectedIds;
  if (action.multiSelect) {
    selectedIds = new Set(state.selectedIds);
    selectedIds.delete(action.id);
  } else {
    selectedIds = new Set();
  }
  const halfSelectedIds = new Set(state.halfSelectedIds);
  halfSelectedIds.delete(action.id);
  return {
    ...state,
    selectedIds,
    halfSelectedIds,
    tabbableId: action.keepFocus ? state.tabbableId : action.id,
    isFocused: true,
    lastUserSelect: action.NotUserAction ? state.lastUserSelect : action.id,
    lastAction: action.type,
    lastInteractedWith: action.lastInteractedWith,
  };
};

const toggleSelectReduce = (state: stateType, action: actionType): stateType & actionType => {
  if (state.disabledIds.has(action.id)) return state;
  let selectedIds;
  const isSelected = state.selectedIds.has(action.id);
  if (action.multiSelect) {
    selectedIds = new Set(state.selectedIds);
    if (isSelected) selectedIds.delete(action.id);
    else selectedIds.add(action.id);
  } else {
    selectedIds = new Set();
    if (!isSelected) selectedIds.add(action.id);
  }

  const halfSelectedIds = new Set(state.halfSelectedIds);
  halfSelectedIds.delete(action.id);
  return {
    ...state,
    selectedIds,
    halfSelectedIds,
    tabbableId: action.id,
    isFocused: true,
    lastUserSelect: action.NotUserAction ? state.lastUserSelect : action.id,
    lastAction: action.type,
    lastInteractedWith: action.lastInteractedWith,
  };
};

const changeSelectManyReduce = (state: stateType, action: actionType): stateType & actionType => {
  let selectedIds;
  const ids = action.ids && action.ids.filter((id: any) => !state.disabledIds.has(id));
  if (action.multiSelect) {
    if (action.select) {
      const setIds = new Set(ids);
      selectedIds = new Set([...Array.from(state.selectedIds), ...Array.from(setIds)]);
    } else {
      selectedIds = difference(state.selectedIds, new Set(ids));
    }
    const halfSelectedIds = difference(state.halfSelectedIds, selectedIds);
    return {
      ...state,
      selectedIds,
      halfSelectedIds,
      lastAction: action.type,
      lastInteractedWith: action.lastInteractedWith,
    };
  }
  return state;
};

const exclusiveChangeSelectManyReduce = (state: stateType, action: actionType): stateType & actionType => {
  let selectedIds;
  const ids = action.ids && action.ids.filter((id: any) => !state.disabledIds.has(id));
  if (action.multiSelect) {
    if (action.select) {
      selectedIds = new Set(ids);
    } else {
      selectedIds = difference(state.selectedIds, new Set(ids));
    }
    const halfSelectedIds = difference(state.halfSelectedIds, selectedIds);
    return {
      ...state,
      selectedIds,
      halfSelectedIds,
      lastAction: action.type,
      lastInteractedWith: action.lastInteractedWith,
    };
  }
  return state;
};

const focusReduce = (state: stateType, action: actionType): stateType & actionType => {
  return {
    ...state,
    tabbableId: action.id,
    isFocused: true,
    lastAction: action.type,
    lastInteractedWith: action.lastInteractedWith,
  };
};

const blurReduce = (state: stateType, action: actionType): stateType & actionType => {
  return {
    ...state,
    isFocused: false,
  };
};

const disableReduce = (state: stateType, action: actionType): stateType & actionType => {
  const disabledIds = new Set(state.disabledIds);
  disabledIds.add(action.id);
  return {
    ...state,
    disabledIds,
  };
};

const enableReduce = (state: stateType, action: actionType): stateType & actionType => {
  const disabledIds = new Set(state.disabledIds);
  disabledIds.delete(action.id);
  return {
    ...state,
    disabledIds,
  };
};

export const treeReducer = (state: stateType, action: actionType): stateType & actionType => {
  const actionReducers = {
    [treeTypes.collapse]: collapseReduce,
    [treeTypes.collapseMany]: collapseManyReduce,
    [treeTypes.expand]: expandReduce,
    [treeTypes.expandMany]: expandManyReduce,
    [treeTypes.toggle]: toggleReduce,
    [treeTypes.halfSelect]: halfSelectReduce,
    [treeTypes.select]: selectReduce,
    [treeTypes.deselect]: deselectReduce,
    [treeTypes.toggleSelect]: toggleSelectReduce,
    [treeTypes.changeSelectMany]: changeSelectManyReduce,
    [treeTypes.exclusiveChangeSelectMany]: exclusiveChangeSelectManyReduce,
    [treeTypes.focus]: focusReduce,
    [treeTypes.blur]: blurReduce,
    [treeTypes.disable]: disableReduce,
    [treeTypes.enable]: enableReduce,
  };

  const reduceFn = actionReducers[action.type || ''];

  if (reduceFn) {
    return reduceFn(state, action);
  } else {
    return state;
  }
};

type useTreeProps = {
  data: any[];
  defaultExpandedIds: string[];
  defaultSelectedIds: string[];
  defaultDisabledIds: string[];
  nodeRefs: any;
  onSelect: ((element: any) => void) | undefined;
  onExpand: ((element: any) => void) | undefined;
  multiSelect: boolean;
  propagateSelect: boolean;
  propagateSelectUpwards: boolean;
};

export const useTree = ({
  data,
  defaultExpandedIds,
  defaultSelectedIds,
  defaultDisabledIds,
  nodeRefs,
  onSelect,
  onExpand,
  multiSelect,
  propagateSelectUpwards,
}: useTreeProps) => {
  const [state, dispatch]: [
    ReducerState<(state: stateType, action: actionType) => stateType>,
    Dispatch<ReducerAction<(state: stateType, action: actionType) => stateType>>,
  ] = useReducer(treeReducer, {
    expandedIds: new Set<string>(defaultExpandedIds),
    disabledIds: new Set<string>(defaultDisabledIds),
    halfSelectedIds: new Set<string>(),
    selectedIds: new Set<string>(defaultSelectedIds),
    tabbableId: data[0].children[0],
    lastUserSelect: data[0].children[0],
    isFocused: false,
  });

  const { selectedIds, expandedIds, disabledIds, tabbableId, halfSelectedIds, lastAction, lastInteractedWith } = state;
  const prevSelectedIds: Set<string | undefined> = usePrevious(selectedIds) || new Set<string>();
  const toggledIds: any = symmetricDifference(selectedIds, prevSelectedIds) || [];

  useEffect(() => {
    if (onSelect) {
      if (toggledIds) {
        for (const toggledId of toggledIds) {
          const isBranch = isBranchNode(data, toggledId);
          onSelect({
            element: data[toggledId],
            isBranch: isBranch,
            isExpanded: isBranch ? expandedIds.has(toggledId) : undefined,
            isSelected: selectedIds.has(toggledId),
            isDisabled: disabledIds.has(toggledId),
            isHalfSelected: isBranch ? halfSelectedIds.has(toggledId) : undefined,
            treeState: state,
          });
        }
      }
    }
  }, [data, selectedIds, expandedIds, disabledIds, halfSelectedIds, toggledIds, onSelect, state]);

  const prevExpandedIds: Set<string | undefined> = usePrevious(expandedIds) || new Set<string>();
  useEffect(() => {
    const toggledExpandIds: any = symmetricDifference(expandedIds, prevExpandedIds) || [];
    if (onExpand) {
      for (const id of toggledExpandIds) {
        onExpand({
          element: data[id],
          isExpanded: expandedIds.has(id),
          isSelected: selectedIds.has(id),
          isDisabled: disabledIds.has(id),
          isHalfSelected: halfSelectedIds.has(id),
          treeState: state,
        });
      }
    }
  }, [data, selectedIds, expandedIds, disabledIds, halfSelectedIds, prevExpandedIds, onExpand, state]);

  //Update parent if a child changes
  useEffect(() => {
    if (propagateSelectUpwards && multiSelect) {
      const idsToUpdate: Set<string> = new Set(toggledIds);
      if (lastInteractedWith) {
        idsToUpdate.add(lastInteractedWith);
      }
      const { every, some, none }: any = propagateSelectChange(data, idsToUpdate, selectedIds, disabledIds);
      for (const id of every) {
        if (!selectedIds.has(id)) {
          dispatch({
            type: treeTypes.select,
            id,
            multiSelect,
            keepFocus: true,
            NotUserAction: true,
            lastInteractedWith,
          });
        }
      }
      for (const id of some) {
        if (!halfSelectedIds.has(id))
          dispatch({
            type: treeTypes.halfSelect,
            id,
            multiSelect,
            keepFocus: true,
            NotUserAction: true,
            lastInteractedWith,
          });
      }
      for (const id of none) {
        if (selectedIds.has(id) || halfSelectedIds.has(id))
          dispatch({
            type: treeTypes.deselect,
            id,
            multiSelect,
            keepFocus: true,
            NotUserAction: true,
            lastInteractedWith,
          });
      }
    }
  }, [
    data,
    multiSelect,
    propagateSelectUpwards,
    selectedIds,
    expandedIds,
    disabledIds,
    halfSelectedIds,
    lastAction,
    prevSelectedIds,
    toggledIds,
    lastInteractedWith,
  ]);

  //Focus
  useEffect(() => {
    if (lastInteractedWith == null) return;
    else if (tabbableId != null) {
      const tabbableNode = nodeRefs.current[tabbableId];
      focusRef(tabbableNode);
    }
  }, [tabbableId, nodeRefs, lastInteractedWith]);

  return { state, dispatch };
};
