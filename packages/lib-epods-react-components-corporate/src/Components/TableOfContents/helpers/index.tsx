import { TreeNode, FlatNode } from '../types';

export const flattenTree = (
  nodes: TreeNode[],
  expanded: Set<string>,
  level = 1,
  parentId: string | null = null
): FlatNode[] => {
  let result: FlatNode[] = [];

  for (const node of nodes) {
    const hasChildren = !!node.children?.length;

    result.push({
      id: node.id,
      label: node.label,
      url: node.url,
      level,
      parentId,
      hasChildren,
    });

    if (hasChildren && expanded.has(node.id)) {
      result = result.concat(flattenTree(node.children ?? [], expanded, level + 1, node.id));
    }
  }

  return result;
};

export const findPathToNode = (nodes: TreeNode[], targetId: string, parents: string[] = []): string[] | null => {
  for (const node of nodes) {
    if (node.id === targetId) {
      return parents;
    }

    if (node.children) {
      const result = findPathToNode(node.children, targetId, [...parents, node.id]);

      if (result) return result;
    }
  }

  return null;
};
