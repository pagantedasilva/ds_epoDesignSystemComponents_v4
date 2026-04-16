import { KeyboardEvent } from 'react';
import { actionType } from './reducer';
import { treeTypes } from './types';
import {
  getAccessibleRange,
  getDescendants,
  getLastAccessible,
  getNextAccessible,
  getParent,
  getPreviousAccessible,
  isBranchNode,
  propagatedIds,
} from './utils';

type HandleKeyDownProps = {
  data: any[];
  expandedIds: Set<string | undefined>;
  selectedIds: Set<string | undefined>;
  disabledIds: Set<string | undefined>;
  tabbableId: string;
  dispatch: React.Dispatch<actionType>;
  propagateCollapse: boolean;
  propagateSelect: boolean;
  multiSelect: boolean;
  expandOnKeyboardSelect: boolean;
  togglableSelect: boolean;
};

type NodeId = string | undefined;
type TreeData = HandleKeyDownProps['data'];

const focusAction = (id: NodeId) => ({
  type: treeTypes.focus,
  id,
  lastInteractedWith: id,
});

const selectManyAction = (ids: NodeId[], multiSelect: boolean, select: boolean, lastInteractedWith?: NodeId) => ({
  type: treeTypes.changeSelectMany,
  ids,
  multiSelect,
  select,
  ...(lastInteractedWith != null && { lastInteractedWith }),
});

const getSelectableIds = (data: TreeData, disabledIds: Set<NodeId>): NodeId[] => {
  const { 0: _root, ...dataWithoutRoot } = data;
  return Object.values(dataWithoutRoot)
    .map((x: any) => x.id)
    .filter((id) => !disabledIds.has(id));
};

const resolvePropagation = (
  data: TreeData,
  ids: NodeId[],
  disabledIds: Set<NodeId>,
  propagateSelect: boolean
): NodeId[] => (propagateSelect ? propagatedIds(data, ids, disabledIds) : ids);

const handleCtrlA = (
  event: KeyboardEvent,
  { data, disabledIds, selectedIds, multiSelect, dispatch, tabbableId }: HandleKeyDownProps
): void => {
  event.preventDefault();
  const ids = getSelectableIds(data, disabledIds);
  const allSelected = Array.from(selectedIds).filter((id) => !disabledIds.has(id)).length === ids.length;

  dispatch(selectManyAction(ids, multiSelect, !allSelected, data[tabbableId].id));
};

const handleCtrlShiftHomeEnd = (
  event: KeyboardEvent,
  { data, expandedIds, disabledIds, multiSelect, propagateSelect, dispatch, tabbableId }: HandleKeyDownProps
): void => {
  const id = data[tabbableId].id;
  const newId = event.key === 'Home' ? data[0].children[0] : getLastAccessible(data, id, expandedIds);

  const range = getAccessibleRange({ data, expandedIds, from: id, to: newId }).filter(
    (id: any) => !disabledIds.has(id)
  );

  dispatch(selectManyAction(resolvePropagation(data, range, disabledIds, propagateSelect), multiSelect, true));
  dispatch(focusAction(newId));
};

const handleShiftArrow = (
  event: KeyboardEvent,
  direction: 'up' | 'down',
  { data, expandedIds, disabledIds, multiSelect, propagateSelect, dispatch, tabbableId }: HandleKeyDownProps
): void => {
  event.preventDefault();
  const id = data[tabbableId].id;
  const targetId =
    direction === 'up' ? getPreviousAccessible(data, id, expandedIds) : getNextAccessible(data, id, expandedIds);

  if (targetId != null || !disabledIds.has(targetId)) {
    dispatch(
      selectManyAction(resolvePropagation(data, [targetId], disabledIds, propagateSelect), multiSelect, true, targetId)
    );
    dispatch(focusAction(targetId));
  }
};

const handleArrowDown = (
  event: KeyboardEvent,
  { data, expandedIds, dispatch, tabbableId }: HandleKeyDownProps
): void => {
  event.preventDefault();
  const next = getNextAccessible(data, data[tabbableId].id, expandedIds);
  if (next != null) {
    dispatch(focusAction(next));
  }
};

const handleArrowUp = (event: KeyboardEvent, { data, expandedIds, dispatch, tabbableId }: HandleKeyDownProps): void => {
  event.preventDefault();
  const previous = getPreviousAccessible(data, data[tabbableId].id, expandedIds);
  if (previous != null) {
    dispatch(focusAction(previous));
  }
};

const handleArrowLeft = (
  event: KeyboardEvent,
  { data, expandedIds, propagateCollapse, dispatch, tabbableId }: HandleKeyDownProps
): void => {
  event.preventDefault();
  const element = data[tabbableId];
  const id = element.id;

  if (isBranchNode(data, id) && expandedIds.has(tabbableId)) {
    if (propagateCollapse) {
      const ids = [id, ...getDescendants(data, id, new Set())];
      dispatch({ type: treeTypes.collapseMany, ids, lastInteractedWith: element.id });
    } else {
      dispatch({ type: treeTypes.collapse, id, lastInteractedWith: id });
    }
    return;
  }

  const isRoot = data[0].children.includes(id);
  if (!isRoot) {
    const parentId = getParent(data, id);
    dispatch(focusAction(parentId));
  }
};

const handleArrowRight = (
  event: KeyboardEvent,
  { data, expandedIds, dispatch, tabbableId }: HandleKeyDownProps
): void => {
  event.preventDefault();
  const element = data[tabbableId];
  const id = element.id;

  if (!isBranchNode(data, id)) return;

  if (expandedIds.has(tabbableId)) {
    dispatch(focusAction(element.children[0]));
  } else {
    dispatch({ type: treeTypes.expand, id, lastInteractedWith: id });
  }
};

const handleHome = (event: KeyboardEvent, { data, dispatch }: HandleKeyDownProps): void => {
  event.preventDefault();
  dispatch(focusAction(data[0].children[0]));
};

const handleEnd = (event: KeyboardEvent, { data, expandedIds, dispatch }: HandleKeyDownProps): void => {
  event.preventDefault();
  const lastAccessible = getLastAccessible(data, data[0].id, expandedIds);
  dispatch(focusAction(lastAccessible));
};

const handleAsterisk = (event: KeyboardEvent, { data, dispatch, tabbableId }: HandleKeyDownProps): void => {
  event.preventDefault();
  const id = data[tabbableId].id;
  const nodes = data[getParent(data, id)].children.filter((x: any) => isBranchNode(data, x));
  dispatch({ type: treeTypes.expandMany, ids: nodes, lastInteractedWith: id });
};

const handleSelect = (
  event: KeyboardEvent,
  {
    data,
    selectedIds,
    disabledIds,
    multiSelect,
    propagateSelect,
    expandOnKeyboardSelect,
    togglableSelect,
    dispatch,
    tabbableId,
  }: HandleKeyDownProps
): void => {
  event.preventDefault();
  const element = data[tabbableId];
  const id = element.id;

  dispatch({
    type: togglableSelect ? treeTypes.toggleSelect : treeTypes.select,
    id,
    multiSelect,
    lastInteractedWith: id,
  });

  if (propagateSelect && !disabledIds.has(element.id)) {
    dispatch(
      selectManyAction(
        propagatedIds(data, [id], disabledIds),
        multiSelect,
        togglableSelect ? !selectedIds.has(id) : true,
        id
      )
    );
  }

  if (expandOnKeyboardSelect) {
    dispatch({ type: treeTypes.toggle, id, lastInteractedWith: id });
  }
};

export const handleKeyDown = (context: HandleKeyDownProps) => (event: KeyboardEvent) => {
  if (event.ctrlKey) {
    if (event.key === 'a') {
      handleCtrlA(event, context);
    } else if (event.shiftKey && (event.key === 'Home' || event.key === 'End')) {
      handleCtrlShiftHomeEnd(event, context);
    }
    return;
  }

  if (event.shiftKey) {
    if (event.key === 'ArrowUp') {
      handleShiftArrow(event, 'up', context);
      return;
    }
    if (event.key === 'ArrowDown') {
      handleShiftArrow(event, 'down', context);
      return;
    }
  }

  switch (event.key) {
    case 'ArrowDown':
      return handleArrowDown(event, context);
    case 'ArrowUp':
      return handleArrowUp(event, context);
    case 'ArrowLeft':
      return handleArrowLeft(event, context);
    case 'ArrowRight':
      return handleArrowRight(event, context);
    case 'Home':
      return handleHome(event, context);
    case 'End':
      return handleEnd(event, context);
    case '*':
      return handleAsterisk(event, context);
    case 'Enter':
    case ' ':
    case 'Spacebar':
      return handleSelect(event, context);
    default:
      return;
  }
};
