import { TMegaMenuItem } from './types';

export function getDeepLevel(nodes: TMegaMenuItem[]): number {
  function dfs(node: TMegaMenuItem, level: number): number {
    if (node.subItems) {
      if (!Array.isArray(node.subItems)) return level;
      if (node.subItems.length === 0) {
        console.warn(`Node with id=${node.id} has empty subItems array`);
        return level;
      }
      const childDepths = node.subItems.map((child) => dfs(child, level + 1));
      return Math.max(...childDepths, level);
    }
    return level;
  }

  if (!Array.isArray(nodes)) return 0;
  return Math.max(0, ...nodes.map((node) => dfs(node, 1)));
}
