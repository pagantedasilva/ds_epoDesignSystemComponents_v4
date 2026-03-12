import { useState, useCallback } from 'react';
import { FlatNode } from '../../types';

type UseTreeKeyboardNavigationParams = {
  flatNodes: FlatNode[];
  expanded: Set<string>;
  setExpanded: React.Dispatch<React.SetStateAction<Set<string>>>;
};

export function useTreeKeyboardNavigation({ flatNodes, expanded, setExpanded }: UseTreeKeyboardNavigationParams) {
  const [focusedId, setFocusedId] = useState<string | null>(null);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!flatNodes.length) return;

      const currentId = focusedId ?? flatNodes[0]?.id;
      if (!currentId) return;

      const index = flatNodes.findIndex((n) => n.id === currentId);
      const current = flatNodes[index];

      switch (e.key) {
        case 'ArrowDown': {
          e.preventDefault();
          const next = flatNodes[index + 1] ?? flatNodes[0];
          setFocusedId(next.id);
          break;
        }

        case 'ArrowUp': {
          e.preventDefault();
          const prev = flatNodes[index - 1] ?? flatNodes[flatNodes.length - 1];
          setFocusedId(prev.id);
          break;
        }

        case 'ArrowRight': {
          e.preventDefault();

          if (current.hasChildren && !expanded.has(current.id)) {
            setExpanded((prev) => new Set(prev).add(current.id));
          } else {
            const child = flatNodes[index + 1];
            if (child && child.parentId === current.id) {
              setFocusedId(child.id);
            }
          }
          break;
        }

        case 'ArrowLeft': {
          e.preventDefault();

          if (current.hasChildren && expanded.has(current.id)) {
            setExpanded((prev) => {
              const next = new Set(prev);
              next.delete(current.id);
              return next;
            });
          } else if (current.parentId) {
            setFocusedId(current.parentId);
          }
          break;
        }

        case 'Home': {
          e.preventDefault();
          setFocusedId(flatNodes[0]?.id ?? null);
          break;
        }

        case 'End': {
          e.preventDefault();
          setFocusedId(flatNodes[flatNodes.length - 1]?.id ?? null);
          break;
        }
      }
    },
    [flatNodes, focusedId, expanded, setExpanded]
  );

  return {
    focusedId,
    setFocusedId,
    onKeyDown,
  };
}
