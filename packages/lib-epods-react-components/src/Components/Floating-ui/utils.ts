import { StyleObject } from 'styletron-react';
import { IMenuItem, StyleParams } from './types';

/**
 * Utility to handle circular focus within a container.
 * @param event - The keyboard event triggering the focus logic.
 * @param containerRef - Ref to the container holding focusable elements.
 */
export const handleCircularFocus = (event: React.KeyboardEvent, containerRef: React.RefObject<HTMLElement>) => {
  if (event.key !== 'Tab') {
    return;
  }

  const focusableElements = Array.from(
    containerRef.current?.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ) || []
  ).filter(
    (el) => !(el as HTMLInputElement | HTMLButtonElement).disabled // Exclude disabled elements
  );

  if (focusableElements.length === 0) {
    return;
  }

  const firstElement = focusableElements[0] as HTMLElement;
  const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
};

export const getFloatingOverrides = (listItem: IMenuItem, override: object | ((item?: IMenuItem) => object)) =>
  typeof override === 'function' ? override(listItem) : override;

export const getStylesOverrides = (
  params: StyleParams,
  override: StyleObject | ((params: StyleParams) => StyleObject)
) => (typeof override === 'function' ? override(params) : override);
