import { useCallback } from 'react';
import type { Ref, RefCallback, MutableRefObject } from 'react';

/**
 * Merges multiple React refs into a single callback ref
 * supports both callback refs and RefObject refs
 */
export function useMergeRefs<T extends HTMLElement>(...refs: Array<Ref<T> | undefined | null>): RefCallback<T> {
  return useCallback((value: T | null) => {
    for (const ref of refs) {
      if (typeof ref === 'function') {
        ref(value);
      } else if (ref != null) {
        (ref as MutableRefObject<T | null>).current = value;
      }
    }
  }, refs);
}
