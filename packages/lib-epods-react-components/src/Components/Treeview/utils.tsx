import { useEffect, useRef } from 'react';

export const composeHandlers =
  (...handlers: any) =>
  (event: Event) => {
    for (const handler of handlers) {
      handler && handler(event);
      if (event.defaultPrevented) {
        break;
      }
    }
  };

export const difference = (a: Set<string | undefined>, b: Set<string | undefined>): Set<string | undefined> => {
  const s = new Set<string | undefined>();
  a.forEach((v) => {
    if (!b.has(v)) {
      s.add(v);
    }
  });
  return s;
};

export const symmetricDifference = (set1: Set<string | undefined>, set2: Set<string | undefined>) => {
  return new Set([...difference(set1, set2), ...difference(set2, set1)]);
};

export const usePrevious = (x: Set<string | undefined>) => {
  const ref = useRef<Set<string | undefined>>(new Set());
  useEffect(() => {
    ref.current = x;
  }, [x]);
  return ref.current;
};

export const isBranchNode = (data: any, i: any) => !!data?.[i]?.children?.length;

export const focusRef = (ref: any) => {
  if (ref != null && ref.focus) {
    ref.focus();
  }
};

export const getParent = (data: any[], id: string) => {
  return data[id].parent;
};

export const getDescendants = (data: any[], i: string, disabledIds: Set<string | undefined>) => {
  const descendants: any[] = [];
  const getDescendantsHelper = (data: any, id: any) => {
    const node = data[id];
    if (node.children == null) return;
    for (const childId of node.children.filter((x: any) => !disabledIds.has(x))) {
      descendants.push(childId);
      getDescendantsHelper(data, childId);
    }
  };
  getDescendantsHelper(data, i);
  return descendants;
};

export const getSibling = (data: any[], id: string, diff: number) => {
  const parentId = getParent(data, id);
  if (parentId != null) {
    const parent = data[parentId];
    const index = parent.children.indexOf(id);
    const siblingIndex = index + diff;
    if (parent.children[siblingIndex]) {
      return parent.children[siblingIndex];
    }
  }
  return null;
};

export const getLastAccessible = (data: any[], id: string, expandedIds: Set<string | undefined>) => {
  let node = data[id];
  const isRoot = data[0].id === id;
  if (isRoot) {
    node = data[data[id].children[data[id].children.length - 1]];
  }
  while (expandedIds.has(node.id) && isBranchNode(data, node.id)) {
    node = data[node.children[node.children.length - 1]];
  }
  return node.id;
};

export const getPreviousAccessible = (data: any[], id: string, expandedIds: Set<string | undefined>) => {
  if (id === data[0].children[0]) {
    return null;
  }
  const previous = getSibling(data, id, -1);
  if (previous == null) {
    return getParent(data, id);
  }
  return getLastAccessible(data, previous, expandedIds);
};

export const getNextAccessible = (data: any[], id: string, expandedIds: Set<string | undefined>) => {
  let nodeId = data[id].id;
  if (isBranchNode(data, nodeId) && expandedIds.has(nodeId)) {
    return data[nodeId].children[0];
  }
  const keepLooping = true;
  while (keepLooping === true) {
    const next = getSibling(data, nodeId, 1);
    if (next != null) {
      return next;
    }
    nodeId = getParent(data, nodeId);

    //we have reached the root so there is no next accessible node
    if (nodeId == null) {
      return null;
    }
  }
};

const classifyParent = (enabledChildren: any[], selectedIds: Set<string | undefined>): 'every' | 'some' | 'none' => {
  if (enabledChildren.every((x: any) => selectedIds.has(x))) return 'every';
  if (enabledChildren.some((x: any) => selectedIds.has(x))) return 'some';
  return 'none';
};

export const propagateSelectChange = (
  data: any[],
  ids: Set<string | undefined>,
  selectedIds: Set<string | undefined>,
  disabledIds: Set<string | undefined>
) => {
  const changes: Record<string, Set<string>> = {
    every: new Set<string>(),
    some: new Set<string>(),
    none: new Set<string>(),
  };
  for (const id of ids) {
    let currentId = id;

    while (true) {
      const parent = getParent(data, currentId || '');
      if (!parent || parent === 0 || disabledIds.has(parent)) break;

      const enabledChildren = data[parent].children.filter((x: any) => !disabledIds.has(x));
      if (enabledChildren.length === 0) break;

      const category = classifyParent(enabledChildren, selectedIds);
      changes[category].add(parent);

      currentId = parent;
    }
  }

  return changes;
};

export const getAccessibleRange = ({
  data,
  expandedIds,
  from,
  to,
}: {
  data: any[];
  expandedIds: Set<string | undefined>;
  from: string;
  to: string;
}) => {
  const range: any = [];
  const max_loop = Object.keys(data).length;
  let count = 0;
  let currentId = from;
  range.push(from);
  if (from < to) {
    while (count < max_loop) {
      currentId = getNextAccessible(data, currentId, expandedIds);
      range.push(currentId);
      if (currentId == null || currentId === to) break;
      count += 1;
    }
  } else if (from > to) {
    while (count < max_loop) {
      currentId = getPreviousAccessible(data, currentId, expandedIds);
      range.push(currentId);
      if (currentId == null || currentId === to) break;
      count += 1;
    }
  }
  return range;
};

export const flattenTree = function (tree: any) {
  let count = 0;
  const flattenedTree: any[] = [];

  const flattenTreeHelper = function (tree: any, parent: any) {
    tree.id = count;
    tree.parent = parent;
    flattenedTree[count] = tree;
    count += 1;
    if (tree.children == null || tree.children.length === 0) return;
    for (const child of tree.children) {
      flattenTreeHelper(child, tree.id);
    }
    tree.children = tree.children.map((x: any) => x.id);
  };

  flattenTreeHelper(tree, null);
  return flattenedTree;
};

export const getAriaSelected = ({
  isSelected,
  isDisabled,
  multiSelect,
}: {
  isSelected: boolean;
  isDisabled: boolean;
  multiSelect: boolean;
}) => {
  if (isDisabled) return undefined;
  if (multiSelect) return isSelected;
  return isSelected ? true : undefined;
};

export const propagatedIds = (data: any[], ids: Array<string | undefined>, disabledIds: Set<string | undefined>) =>
  ids.concat(
    ...ids.filter((id: any) => isBranchNode(data, id)).map((id: any) => getDescendants(data, id, disabledIds))
  );

const isIE = () => window.navigator.userAgent.match(/Trident/);

export const onComponentBlur = (event: any, treeNode: any, callback: any) => {
  if (isIE()) {
    setTimeout(() => !treeNode.contains(document.activeElement) && callback(), 0);
  } else {
    !treeNode.contains(event.nativeEvent.relatedTarget) && callback();
  }
};
