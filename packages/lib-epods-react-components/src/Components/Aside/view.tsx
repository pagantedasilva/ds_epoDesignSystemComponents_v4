import React, { useCallback, useEffect, useMemo } from 'react';
import { useStyletron } from 'baseui';
import { Button } from '../Button';
import { getStyles, getDragCapturePosition } from './styles';
import { IDummyProps } from './types';
import useOnClickOutside from '../../Utilities/hooks/useOnClickOutside';
import { hasContainerSizes, initialPinState, getPageXFromEvent } from './utils';

export const Aside: React.FC<IDummyProps> = ({
  defaultIsExpanded = true,
  expanded,
  onClose,
  containerSizes = [],
  pinMode,
  pinned,
  closeable = false,
  defaultSizeIndex = 0,
  sizeIndex,
  pinable = true,
  minimumOverlayWidth = 200,
  maximumOverlayWidth,
  initialOverlayWidth,
  headerStyle,
  bodyStyle,
  overlayContainerStyle,
  onPinModeChanged,
  onSizeChanged,
  onWidthChanged,
  onDragging,
  onClickOutside,
  onKeyDownResize,
  orientation: orientationProp,
  children,
  ...rest
}) => {
  const [css] = useStyletron();
  const cssVersion = 'epo-aside';

  const orientation = orientationProp ?? 'left';

  const { className, ...restWithoutClassName } = rest;

  // Internal state (uncontrolled mode)
  const [isExpanded, setIsExpanded] = React.useState(defaultIsExpanded);
  const [isPinned, setIsPinned] = React.useState(!pinable || initialPinState(pinMode));
  const [isSlidingInProgress, setIsSlidingInProgress] = React.useState(false);

  const defaultWidthSize = Array.isArray(containerSizes)
    ? defaultSizeIndex > -1 && defaultSizeIndex < containerSizes.length
      ? defaultSizeIndex
      : -1
    : 0;
  const [widthIndex, setWidthIndex] = React.useState(defaultWidthSize);

  // Determine actual values (controlled overrides internal state)
  const isExpandedValue = expanded ?? isExpanded;
  const isPinnedValue = pinned ?? isPinned;
  const widthIndexValue = sizeIndex ?? widthIndex;

  const isRightOriented = orientation === 'right';

  const STYLES = useMemo(
    () =>
      getStyles({
        isRightOriented,
        isExpanded: isExpandedValue,
        isPinned: isPinnedValue,
        isSlidingInProgress,
      }),
    [isRightOriented, isExpandedValue, isPinnedValue, isSlidingInProgress]
  );

  // Default preset widths [S, M, L]
  const defaultWidths = [400, 800, 1200];

  /**
   * Apply maximumOverlayWidth constraint during resize (drag/keyboard).
   * Does not apply to S/M/L preset size buttons.
   */
  const applyMaxWidthConstraint = (width: number): number => {
    if (maximumOverlayWidth !== undefined) {
      return Math.min(width, maximumOverlayWidth);
    }
    return width;
  };

  /**
   * Helper to get width for a given size index
   * Priority: containerSizes prop > defaultWidths fallback
   */
  const getWidthForIndex = (index: number): number =>
    Array.isArray(containerSizes) && index >= 0 && index < containerSizes.length
      ? containerSizes[index]
      : (defaultWidths[index] ?? defaultWidths[0]);

  const calculateInitialWidth = (): number => {
    if (initialOverlayWidth !== undefined) {
      return initialOverlayWidth;
    }

    // Use the current width index (from defaultSizeIndex or controlled sizeIndex)
    if (widthIndexValue >= 0) {
      return getWidthForIndex(widthIndexValue);
    }

    // Fallback to first size if no index selected
    return getWidthForIndex(0);
  };

  const initialWidth = calculateInitialWidth();
  const widthRef = React.useRef(initialWidth);

  const isContainerSizeMode = hasContainerSizes(containerSizes);
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const placeholderOverlayRef = React.useRef<HTMLDivElement>(null);

  if (!children) {
    throw new Error('Aside component needs to have either one of `children` or `bottomGroup` passed as prop.');
  }

  /**
   * Apply a preset size (S|M|L) to both overlay and placeholder elements
   * Called when user clicks a size button
   */
  const setStandardWidthForOverlay = useCallback(
    (index: number) => {
      const width = getWidthForIndex(index);

      if (overlayRef?.current) {
        overlayRef.current.style.width = `${width}px`;
      }

      if (placeholderOverlayRef?.current) {
        // Placeholder only takes space when pinned
        placeholderOverlayRef.current.style.width = isPinnedValue ? `${width}px` : '0px';
      }
    },
    [containerSizes, maximumOverlayWidth, isPinnedValue]
  );

  /**
   * Sync internal state when controlled props change
   */
  useEffect(() => {
    if (!placeholderOverlayRef?.current) return;

    const isActiveAndPinned = isExpandedValue && isPinnedValue && overlayRef?.current;
    placeholderOverlayRef.current.style.width = isActiveAndPinned ? overlayRef.current.style.width : '0px';
  }, [isExpandedValue, isPinnedValue]);

  useEffect(() => {
    if (sizeIndex !== undefined && overlayRef.current) {
      setStandardWidthForOverlay(sizeIndex);
    }
  }, [sizeIndex, setStandardWidthForOverlay]);

  const calculateWidthByOrientation = (pageX: number): number => {
    if (!overlayRef.current) return 0;

    const overlayRect = overlayRef.current.getBoundingClientRect();
    return isRightOriented ? overlayRect.right - pageX : pageX - overlayRect.left;
  };

  /**
   * Apply width to overlay and placeholder elements
   * Shared logic between onDrag and onDragEnd
   */
  const applyWidthToElements = (width: number): void => {
    const getConstrainedWidth = (): number => {
      if (width > minimumOverlayWidth) return width;
      return isPinnedValue ? minimumOverlayWidth : 0;
    };
    const constrainedWidth = getConstrainedWidth();

    if (overlayRef.current) {
      overlayRef.current.style.width = `${constrainedWidth}px`;
    }

    if (placeholderOverlayRef.current) {
      const placeholderWidth = Math.max(width, minimumOverlayWidth);
      placeholderOverlayRef.current.style.width = isPinnedValue ? `${placeholderWidth}px` : '0px';
    }
  };

  // Deselect size button (S/M/L) when user manually resizes
  const deselectSizeButton = (event: React.SyntheticEvent | React.KeyboardEvent) => {
    if (widthIndexValue !== -1) {
      if (sizeIndex === undefined) {
        setWidthIndex(-1);
      }
      onSizeChanged?.({ event: event as React.SyntheticEvent<HTMLButtonElement>, selectedIndex: -1 });
    }
  };

  const onDragStart = () => {
    setIsSlidingInProgress(true);
  };

  const onDrag = (event: React.DragEvent<HTMLDivElement> & React.TouchEvent<HTMLDivElement>) => {
    const pageX = getPageXFromEvent(event);
    if (pageX === 0 || !overlayRef.current) return;

    const width = applyMaxWidthConstraint(calculateWidthByOrientation(pageX));

    deselectSizeButton(event);

    applyWidthToElements(width);
    onDragging?.(width);
  };

  const onDragEnd = (event: React.DragEvent<HTMLDivElement> & React.TouchEvent<HTMLDivElement>) => {
    setIsSlidingInProgress(false);

    if (!overlayRef.current) return;

    const pageX = getPageXFromEvent(event);

    // If pageX is 0, keep the current width
    if (pageX === 0) {
      overlayRef.current.style.cursor = 'default';
      return;
    }

    const width = applyMaxWidthConstraint(calculateWidthByOrientation(pageX));
    applyWidthToElements(width);

    widthRef.current = width;
    onWidthChanged?.(width);

    overlayRef.current.style.cursor = 'default';
  };

  const onClickOutsideInternalHandler = () => {
    if (!isPinnedValue && onClickOutside && isExpandedValue) {
      onClickOutside();
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (typeof onKeyDownResize === 'function') {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        deselectSizeButton(e);
      }

      onKeyDownResize(e, {
        asideRef: overlayRef,
        pinnedSpaceRef: placeholderOverlayRef,
        orientation,
        minimumOverlayWidth,
        maximumOverlayWidth: maximumOverlayWidth ?? Infinity,
      });
    }
  };

  const { ref: refOnClickOutside } = useOnClickOutside(onClickOutsideInternalHandler);

  const getPlaceholderWidth = (): string => {
    // Not expanded or not pinned = no placeholder space needed
    if (!isExpandedValue || !isPinnedValue) {
      return '0px';
    }

    // Pinned and expanded - determine which width to use
    const effectiveIndex = Math.max(widthIndexValue, 0);
    const width = initialOverlayWidth ?? getWidthForIndex(effectiveIndex);

    return `${width}px`;
  };

  const handleSizeClick = (index: number) => (event: React.SyntheticEvent<HTMLButtonElement>) => {
    // Only update internal state if uncontrolled
    if (sizeIndex === undefined) {
      setWidthIndex(index);
    }
    setStandardWidthForOverlay(index);
    onSizeChanged?.({ event, selectedIndex: index });
  };

  return (
    <div
      ref={refOnClickOutside}
      data-epo={cssVersion}
      className={`${css(STYLES.CONTAINER)}${className ? ` ${className}` : ''}`}
      {...restWithoutClassName}
    >
      {/* Placeholder - reserves space when pinned */}
      <div
        className={css({
          ...STYLES.PLACEHOLDER,
          width: getPlaceholderWidth(),
        })}
        ref={placeholderOverlayRef}
        data-epo="placeholder"
      />

      {/* Overlay - absolutely positioned */}
      <div
        className={css({
          ...STYLES.OVERLAY,
          width: `${isExpandedValue ? initialWidth : 0}px`,
          minWidth: `${isExpandedValue ? minimumOverlayWidth : 0}px`,
          visibility: isExpandedValue ? 'visible' : 'hidden',
        })}
        ref={overlayRef}
        data-epo="overlay"
        data-testid="overlay"
      >
        {/* Content wrapper */}
        <div
          className={css({
            ...STYLES.CONTENT_WRAPPER,
            ...overlayContainerStyle,
          })}
        >
          <div
            className={css({
              ...STYLES.HEADER,
              ...headerStyle,
            })}
          >
            <div className="d-flex">
              {isContainerSizeMode && (
                <>
                  <Button
                    className={css({ ...STYLES.SIZES_ACTION, display: 'flex' })}
                    theme="toggle"
                    shape="first"
                    isSelected={widthIndexValue === 0}
                    onClick={handleSizeClick(0)}
                  >
                    S
                  </Button>
                  <Button
                    theme="toggle"
                    className={css({ ...STYLES.SIZES_ACTION })}
                    shape="square"
                    isSelected={widthIndexValue === 1}
                    onClick={handleSizeClick(1)}
                  >
                    M
                  </Button>
                  <Button
                    theme="toggle"
                    className={css({ ...STYLES.SIZES_ACTION })}
                    shape="last"
                    isSelected={widthIndexValue === 2}
                    onClick={handleSizeClick(2)}
                  >
                    L
                  </Button>
                </>
              )}
            </div>
            <div className={css(STYLES.RIGHT_ACTION_CONTAINER)}>
              {pinable && (
                <Button
                  theme="toggle-phantom"
                  isSelected={isPinnedValue}
                  onClick={(event) => {
                    const newPinState = !isPinnedValue;

                    // Only update internal state if uncontrolled
                    if (pinned === undefined) {
                      setIsPinned(newPinState);
                    }

                    if (placeholderOverlayRef.current) {
                      if (newPinState && overlayRef.current) {
                        placeholderOverlayRef.current.style.width = overlayRef.current.style.width;
                      } else {
                        placeholderOverlayRef.current.style.width = '0px';
                      }
                    }

                    onPinModeChanged?.({ event, isPinned: newPinState });
                  }}
                  iconBefore="pin"
                  aria-label="Pin Button"
                />
              )}
              {closeable && (
                <Button
                  className={css({ ...STYLES.CLOSE })}
                  onClick={(event) => {
                    // Only update internal state if uncontrolled
                    if (expanded === undefined) {
                      setIsExpanded(false);
                    }
                    onClose?.({ event, isOpen: false });
                  }}
                  theme="toggle-phantom"
                  iconBefore="close"
                  aria-label="Close Button"
                />
              )}
            </div>
          </div>
          <div className={css({ height: 'inherit', ...bodyStyle })}>{children}</div>
        </div>

        {/* Resizer - with order control for positioning */}
        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize panel"
          className={css(STYLES.SLIDER)}
          draggable
          onDragStart={onDragStart}
          onTouchStart={onDragStart}
          onDrag={onDrag}
          onTouchMove={onDrag}
          onKeyDown={onKeyDown}
          onDragEnd={onDragEnd}
          onTouchEnd={onDragEnd}
          tabIndex={isExpandedValue ? 0 : -1}
        />
      </div>

      {/* Drag capture overlay */}
      {isSlidingInProgress && (
        <div
          data-epo="capture-event"
          className={css({
            ...STYLES.DRAG_CAPTURE,
            ...getDragCapturePosition(isRightOriented, widthRef.current),
          })}
        />
      )}
    </div>
  );
};
