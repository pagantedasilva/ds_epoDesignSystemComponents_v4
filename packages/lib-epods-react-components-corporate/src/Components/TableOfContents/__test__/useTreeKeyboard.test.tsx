import { renderHook, act } from '@testing-library/react';
import { useTreeKeyboardNavigation } from '../helpers/hooks/useTreeKeyboardNavigation';
import { FlatNode } from '../types';

function createNode(overrides: Partial<FlatNode> = {}): FlatNode {
  return {
    id: '1',
    label: 'Node',
    level: 1,
    url: '/node',
    parentId: null,
    hasChildren: false,
    ...overrides,
  };
}

function keyEvent(key: string) {
  return {
    key,
    preventDefault: jest.fn(),
  } as unknown as React.KeyboardEvent;
}

describe('useTreeKeyboardNavigation', () => {
  const nodes: FlatNode[] = [
    createNode({ id: '1', hasChildren: true }),
    createNode({ id: '2', parentId: '1', level: 2 }),
    createNode({ id: '3' }),
  ];

  test('ArrowDown moves focus to next node', () => {
    const { result } = renderHook(() =>
      useTreeKeyboardNavigation({
        flatNodes: nodes,
        expanded: new Set(),
        setExpanded: jest.fn(),
      })
    );

    act(() => result.current.setFocusedId('1'));

    act(() => result.current.onKeyDown(keyEvent('ArrowDown')));

    expect(result.current.focusedId).toBe('2');
  });

  test('ArrowUp moves focus to previous node', () => {
    const { result } = renderHook(() =>
      useTreeKeyboardNavigation({
        flatNodes: nodes,
        expanded: new Set(),
        setExpanded: jest.fn(),
      })
    );

    act(() => result.current.setFocusedId('2'));

    act(() => result.current.onKeyDown(keyEvent('ArrowUp')));

    expect(result.current.focusedId).toBe('1');
  });

  test('ArrowRight expands node if it has children', () => {
    const setExpanded = jest.fn();

    const { result } = renderHook(() =>
      useTreeKeyboardNavigation({
        flatNodes: nodes,
        expanded: new Set(),
        setExpanded,
      })
    );

    act(() => result.current.setFocusedId('1'));

    act(() => result.current.onKeyDown(keyEvent('ArrowRight')));

    expect(setExpanded).toHaveBeenCalled();
  });

  test('ArrowRight moves focus to first child if expanded', () => {
    const { result } = renderHook(() =>
      useTreeKeyboardNavigation({
        flatNodes: nodes,
        expanded: new Set(['1']),
        setExpanded: jest.fn(),
      })
    );

    act(() => result.current.setFocusedId('1'));

    act(() => result.current.onKeyDown(keyEvent('ArrowRight')));

    expect(result.current.focusedId).toBe('2');
  });

  test('ArrowLeft collapses expanded node', () => {
    const setExpanded = jest.fn();

    const { result } = renderHook(() =>
      useTreeKeyboardNavigation({
        flatNodes: nodes,
        expanded: new Set(['1']),
        setExpanded,
      })
    );

    act(() => result.current.setFocusedId('1'));

    act(() => result.current.onKeyDown(keyEvent('ArrowLeft')));

    expect(setExpanded).toHaveBeenCalled();
  });

  test('ArrowLeft moves focus to parent', () => {
    const { result } = renderHook(() =>
      useTreeKeyboardNavigation({
        flatNodes: nodes,
        expanded: new Set(),
        setExpanded: jest.fn(),
      })
    );

    act(() => result.current.setFocusedId('2'));

    act(() => result.current.onKeyDown(keyEvent('ArrowLeft')));

    expect(result.current.focusedId).toBe('1');
  });

  test('Home moves focus to first node', () => {
    const { result } = renderHook(() =>
      useTreeKeyboardNavigation({
        flatNodes: nodes,
        expanded: new Set(),
        setExpanded: jest.fn(),
      })
    );

    act(() => result.current.setFocusedId('3'));

    act(() => result.current.onKeyDown(keyEvent('Home')));

    expect(result.current.focusedId).toBe('1');
  });

  test('End moves focus to last node', () => {
    const { result } = renderHook(() =>
      useTreeKeyboardNavigation({
        flatNodes: nodes,
        expanded: new Set(),
        setExpanded: jest.fn(),
      })
    );

    act(() => result.current.onKeyDown(keyEvent('End')));

    expect(result.current.focusedId).toBe('3');
  });
});
