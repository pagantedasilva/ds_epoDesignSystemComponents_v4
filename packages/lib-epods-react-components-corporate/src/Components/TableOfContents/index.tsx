import React, { useMemo, useRef, useState, useEffect } from 'react';
import { ListItem } from './components/ListItem';
import { flattenTree, findPathToNode } from './helpers';
import { TableOfContentsProps } from './types';
import { useTreeKeyboardNavigation } from './helpers/hooks/useTreeKeyboardNavigation';

export const TableOfContents = (props: TableOfContentsProps) => {
  const { items, onNavigate, activeElementId } = props;
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const itemRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  const flatNodes = useMemo(() => flattenTree(items, expanded), [expanded, items]);
  const { focusedId, setFocusedId, onKeyDown } = useTreeKeyboardNavigation({
    flatNodes,
    expanded,
    setExpanded,
  });

  const firstId = flatNodes[0]?.id;
  const tabbableId = focusedId ?? firstId;

  useEffect(() => {
    if (!activeElementId) return;

    const parentPath = findPathToNode(items, activeElementId);

    setExpanded(() => {
      const next = new Set<string>();

      // expand only parents of active
      parentPath?.forEach((id) => next.add(id));

      // optionally expand active itself
      next.add(activeElementId);

      return next;
    });

    setFocusedId(activeElementId);
  }, [activeElementId, items]);

  /* ---- move DOM focus ---- */
  useEffect(() => {
    if (focusedId) {
      itemRefs.current.get(focusedId)?.focus();
    }
  }, [focusedId]);

  return (
    <ul
      role="tree"
      aria-label="Tree View"
      style={{ listStyle: 'none', gap: 'var(--epods--space-inset-xxs)' }}
      className="d-flex flex-column m-0 p-0"
    >
      {flatNodes.map((node) => {
        const isExpanded = expanded.has(node.id);
        const isTabbable = node.id === tabbableId;
        const isVisuallyFocused = node.id === focusedId;

        return (
          <ListItem
            key={node.id}
            node={node}
            isFocused={isVisuallyFocused}
            isTabbable={isTabbable}
            isExpanded={isExpanded}
            setFocusedId={setFocusedId}
            ref={(el) => {
              if (el) {
                itemRefs.current.set(node.id, el);
              } else {
                itemRefs.current.delete(node.id);
              }
            }}
            onKeyDown={onKeyDown}
            onNavigate={onNavigate}
            onToggle={(node) => {
              setExpanded((prev) => {
                const next = new Set(prev);
                next.has(node.id) ? next.delete(node.id) : next.add(node.id);
                return next;
              });
            }}
          />
        );
      })}
    </ul>
  );
};

TableOfContents.displayName = 'TableOfContents';

export type { TableOfContentsProps, FlatNode, TreeNode } from './types';
