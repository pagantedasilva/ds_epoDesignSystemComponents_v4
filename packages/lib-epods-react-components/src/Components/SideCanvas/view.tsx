import React, { useRef, forwardRef } from 'react';
import { useSideCanvasStyles } from './styles';
import { IDummyProps } from './types';
import useOnClickOutside from '../../Utilities/hooks/useOnClickOutside';
import * as meta from '../../meta-data.json';

export const View = forwardRef<HTMLDivElement, IDummyProps>(
  (
    {
      isOpen,
      onClose,
      children,
      backdrop = true,
      shadow = true,
      closeOnClickOutside = true,
      asOverlay = true,
      anchorPosition = 'left',
      width,
      height,
      fullHeight = false,
      offset,
    },
    ref
  ) => {
    const { ref: clickOutsideRef } = useOnClickOutside(() => {
      if (closeOnClickOutside && isOpen) {
        onClose();
      }
    });
    const internalRef = useRef<HTMLDivElement>(null);
    const effectiveRef = ref || internalRef || clickOutsideRef;

    const { sideCanvasStyle, backdropStyle } = useSideCanvasStyles({
      isOpen,
      backdrop,
      shadow,
      asOverlay,
      anchorPosition,
      width,
      height,
      fullHeight,
      offset,
    });

    return (
      <>
        {backdrop && (
          <div data-epo={`side-canvas-backdrop-${meta.version}`} className={backdropStyle} onClick={onClose} />
        )}
        <div data-epo={`side-canvas-${meta.version}`} className={sideCanvasStyle} ref={effectiveRef}>
          {children}
        </div>
      </>
    );
  }
);
