import React, { useRef, forwardRef } from 'react';
import { Backdrop } from './components/Backdrop';
import { SideCanvasContent } from './components/SideCanvasContent';
import { useSideCanvasStyles } from './styles';
import { IDummyProps } from './types';
import useOnClickOutside from '../../Utilities/hooks/useOnClickOutside';
import ReactFocusLock from 'react-focus-lock';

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
      offsetContainer = false,
      autoFocus = false,
      returnFocus = false,
      shards = [],
      focusLockOverrides = {},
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

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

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
      offsetContainer,
    });

    return (
      <>
        <Backdrop backdrop={backdrop} backdropStyle={backdropStyle} onClose={onClose} />
        {isOpen ? (
          <ReactFocusLock autoFocus={autoFocus} returnFocus={returnFocus} shards={shards} {...focusLockOverrides}>
            <SideCanvasContent
              sideCanvasStyle={sideCanvasStyle}
              effectiveRef={effectiveRef}
              handleKeyDown={handleKeyDown}
            >
              {children}
            </SideCanvasContent>
          </ReactFocusLock>
        ) : (
          <SideCanvasContent
            sideCanvasStyle={sideCanvasStyle}
            effectiveRef={effectiveRef}
            handleKeyDown={handleKeyDown}
          >
            {children}
          </SideCanvasContent>
        )}
      </>
    );
  }
);
