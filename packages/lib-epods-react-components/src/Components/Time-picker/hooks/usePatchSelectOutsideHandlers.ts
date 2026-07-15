import { RefObject, useEffect } from 'react';

const containsNode = (parent?: HTMLElement, child?: HTMLElement) => Boolean(child && parent?.contains(child));

/**
 * Fixes BaseWeb `Select` component dropdown behavior in Shadow DOM by using
 * `event.composedPath()[0]` instead of the retargeted `event.target`.
 *
 * This uses the exact BaseWeb implementation, but changes the `event.target` for event.composedPath()[0] for MFEs.
 */
export function usePatchSelectOutsideHandlers(selectRef: RefObject<any>) {
  useEffect(() => {
    const localRef = selectRef.current;
    if (!localRef) return;

    localRef.handleTouchOutside = (event: TouchEvent) => {
      const target = (event.composedPath ? event.composedPath()[0] : event.target) as HTMLElement;

      if (containsNode(localRef.dropdown.current, target)) return;

      if (!containsNode(localRef.anchor.current, target)) {
        localRef.props.onClose?.();
      }
    };

    localRef.handleClickOutside = (event: MouseEvent) => {
      const target = (event.composedPath ? event.composedPath()[0] : event.target) as HTMLElement;

      if (localRef.justSelected) {
        localRef.justSelected = false;
        return;
      }

      if (containsNode(localRef.dropdown.current, target)) return;

      const isFocused = localRef.state.isFocused || localRef.state.isPseudoFocused;
      if (isFocused && !containsNode(localRef.anchor.current, target)) {
        localRef.handleBlur(event);
      }
    };
  }, [selectRef]);
}
