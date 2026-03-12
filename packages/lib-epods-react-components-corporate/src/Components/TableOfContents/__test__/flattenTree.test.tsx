import { flattenTree } from '../helpers';
import { TreeNode } from '../types';

const tree: TreeNode[] = [
  {
    id: '1',
    label: 'Parent',
    url: '/parent',
    children: [
      {
        id: '1-1',
        label: 'Child 1',
        url: '/child1',
      },
      {
        id: '1-2',
        label: 'Child 2',
        url: '/child2',
      },
    ],
  },
  {
    id: '2',
    label: 'Second',
    url: '/second',
  },
];

describe('flattenTree', () => {
  test('flattens only root nodes when nothing expanded', () => {
    const result = flattenTree(tree, new Set());

    expect(result).toHaveLength(2);
    expect(result.map((n) => n.id)).toEqual(['1', '2']);
  });

  test('includes children when node is expanded', () => {
    const result = flattenTree(tree, new Set(['1']));

    expect(result.map((n) => n.id)).toEqual(['1', '1-1', '1-2', '2']);
  });

  test('sets correct levels', () => {
    const result = flattenTree(tree, new Set(['1']));

    const parent = result.find((n) => n.id === '1');
    const child = result.find((n) => n.id === '1-1');

    expect(parent?.level).toBe(1);
    expect(child?.level).toBe(2);
  });

  test('sets correct parentId', () => {
    const result = flattenTree(tree, new Set(['1']));

    const child = result.find((n) => n.id === '1-1');

    expect(child?.parentId).toBe('1');
  });

  test('marks nodes with children', () => {
    const result = flattenTree(tree, new Set());

    const parent = result.find((n) => n.id === '1');

    expect(parent?.hasChildren).toBe(true);
  });
});
