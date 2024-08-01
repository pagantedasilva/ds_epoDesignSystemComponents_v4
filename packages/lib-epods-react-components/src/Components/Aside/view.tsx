import React, { useEffect } from 'react';
import { useStyletron } from 'baseui';
import { Button } from '../Button';
import { STYLES } from './styles';
import { IDummyProps, TPinMode } from './types';
import useOnClickOutside from '../../Utilities/hooks/useOnClickOutside';

const hasContainerSizes = (sizes: number[] | undefined) => Array.isArray(sizes) && sizes.length === 3;

const initialPinState = (pinMode: TPinMode) => {
  return pinMode ? pinMode.default : false;
};

const cloneWithProp = (child: React.ReactElement<any, string | React.JSXElementConstructor<any>>, prop: any) =>
  React.cloneElement(child, { ...prop });

export const Aside: React.FC<IDummyProps> = ({
  defaultIsExpanded = true,
  onClose,
  containerSizes = [],
  pinMode,
  closeable = false,
  defaultSizeIndex = 0,
  pinable = true,
  minimumOverlayWidth = 200,
  initialOverlayWidth,
  headerStyle,
  bodyStyle,
  overlayContainerStyle,
  onPinModeChanged,
  onSizeChanged,
  onWidthChanged,
  onClickOutside,
  children,
  ...rest
}) => {
  const [css] = useStyletron();
  const cssVersion = 'epo-aside';

  const { className, ...restWithoutClassName } = rest;
  const [isExpanded, setIsExpanded] = React.useState(defaultIsExpanded);
  const [isPinned, setIsPinned] = React.useState(!pinable || initialPinState(pinMode));
  const [isSlidingInProgress, setIsSlidingInProgress] = React.useState(false);

  const defaultWidthSize = Array.isArray(containerSizes)
    ? defaultSizeIndex > -1 && defaultSizeIndex < containerSizes.length
      ? defaultSizeIndex
      : -1
    : 0;
  const [widthIndex, setWidthIndex] = React.useState(defaultWidthSize);
  const defaultWidths = [400, 800, 1200];

  const initialWidth =
    initialOverlayWidth || (containerSizes && Array.isArray(containerSizes))
      ? containerSizes[widthIndex]
      : defaultWidths[widthIndex];

  const widthRef = React.useRef(initialWidth);

  const isContainerSizeMode = hasContainerSizes(containerSizes);
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const placeholderOverlayRef = React.useRef<HTMLDivElement>(null);

  if (!children) {
    throw new Error('Aside component needs to have either one of `children` or `bottomGroup` passed as prop.');
  }

  const setStandardWidthForOverlay = (index: number) => {
    if (overlayRef && overlayRef.current) {
      const element = overlayRef.current as HTMLDivElement;
      if (containerSizes && index < containerSizes?.length) {
        element.style.width = containerSizes[index] + 'px';
      }
    }
    if (placeholderOverlayRef && placeholderOverlayRef.current) {
      const element = placeholderOverlayRef.current as HTMLDivElement;
      if (containerSizes && index < containerSizes?.length) {
        element.style.width = (isPinned ? containerSizes[index] : 0) + 'px';
      }
    }
  };

  /**
   * Closing the overlay and it is pinned
   */
  useEffect(() => {
    defaultIsExpanded !== isExpanded && setIsExpanded(defaultIsExpanded);

    if (placeholderOverlayRef && placeholderOverlayRef.current) {
      const element = placeholderOverlayRef.current as HTMLDivElement;

      if (!defaultIsExpanded) {
        element.style.width = 0 + 'px';
      } else {
        if (overlayRef && overlayRef.current) {
          const overlayElement = overlayRef.current as HTMLDivElement;
          element.style.width = isPinned ? overlayElement.style.width : 0 + 'px';
        }
      }
    }
  }, [defaultIsExpanded]);

  const onDragStart = () => {
    setWidthIndex(-1);
    setIsSlidingInProgress(true);
  };

  const onDragEnd = (event: React.DragEvent<HTMLDivElement> & React.TouchEvent<HTMLDivElement>) => {
    if (overlayRef && overlayRef.current) {
      const overlayElement = overlayRef.current as HTMLDivElement;
      const width = event.changedTouches && event.changedTouches.length ? event.changedTouches[0].pageX : event.pageX;
      const intermediateWidthDependingOnLimit =
        width > minimumOverlayWidth ? width : isPinned ? minimumOverlayWidth : 0;

      overlayElement.style.width = intermediateWidthDependingOnLimit + 'px';
      if (placeholderOverlayRef && placeholderOverlayRef.current) {
        const placeholderElement = placeholderOverlayRef.current as HTMLDivElement;
        const width = event.changedTouches && event.changedTouches.length ? event.changedTouches[0].pageX : event.pageX;
        const intermediatePlaceholderWidthDependingOnLimit = width > minimumOverlayWidth ? width : minimumOverlayWidth;

        placeholderElement.style.width = (isPinned ? intermediatePlaceholderWidthDependingOnLimit : 0) + 'px';
      }

      setIsSlidingInProgress(false);
      if (widthRef) {
        widthRef.current = width;
        onWidthChanged && onWidthChanged(width);
      }
      if (overlayRef && overlayRef.current) {
        (overlayRef.current as HTMLDivElement).style.cursor = 'default';
      }
    }
  };

  const renderChildrenWithProps = (children: any, props: any) =>
    React.Children.map(children, (child) => {
      if (React.isValidElement(child)) {
        return cloneWithProp(child, { ...props });
      }
      return child;
    });

  const onClickOutsideInternalHandler = () => {
    if (!isPinned && onClickOutside && isExpanded) {
      onClickOutside();
    }
  };

  const { ref: refOnClickOutside } = useOnClickOutside(onClickOutsideInternalHandler);

  const getWidth = (index: number) =>
    containerSizes && Array.isArray(containerSizes) ? containerSizes[index] : defaultWidths[index];

  const getInitialWidth = () => {
    /**
     * User opens the overlay with no size selected (previously changed the width by sliding) and clicks pin button
     */
    const index = isPinned && widthIndex < 0 ? 0 : widthIndex;

    if (isPinned && widthIndex < 0) {
      return (initialOverlayWidth || getWidth(index)) + 'px';
    }

    return (!isExpanded || !isPinned ? 0 : initialOverlayWidth || getWidth(index)) + 'px';
  };

  return (
    <div
      ref={refOnClickOutside}
      data-epo={cssVersion}
      className={css({ ...STYLES.CONTAINER })}
      {...restWithoutClassName}
    >
      <div
        className={
          css({
            ...STYLES.PLACEHOLDER,
            width: getInitialWidth(),
          }) + ` ${className || ''}	`
        }
        ref={placeholderOverlayRef}
        data-epo="placeholder"
      ></div>
      <div
        className={css({
          ...STYLES.OVERLAY,
          width: (isExpanded ? initialOverlayWidth || containerSizes[0] || defaultWidths[0] : 0) + 'px',
          minWidth: (isExpanded ? minimumOverlayWidth : 0) + 'px',
          boxShadow: isExpanded && !isPinned ? 'var(--epods--box-shadow-forth-right)' : 'none',
          visibility: isExpanded ? 'visible' : 'hidden',
        })}
        ref={overlayRef}
        data-epo="overlay"
      >
        {/* Check the width of the resizer in style.tsx */}
        <div className={css({ width: 'calc(100% - 7px)', ...overlayContainerStyle })}>
          <div
            className={css({
              display: 'flex',
              padding: 'var(--epods--space-inset-s)',
              justifyContent: 'space-between',
              alignItems: 'center',
              ...headerStyle,
            })}
          >
            <div>
              {isContainerSizeMode && (
                <>
                  <Button
                    className={css({ ...STYLES.SIZES_ACTION })}
                    theme="toggle"
                    shape="first"
                    isSelected={widthIndex == 0}
                    onClick={(
                      event:
                        | React.MouseEvent<HTMLButtonElement, MouseEvent>
                        | React.MouseEvent<HTMLButtonElement, MouseEvent>
                    ) => {
                      setWidthIndex(0);
                      setStandardWidthForOverlay(0);
                      onSizeChanged && onSizeChanged(event, 0);
                    }}
                  >
                    S
                  </Button>
                  <Button
                    theme="toggle"
                    className={css({ ...STYLES.SIZES_ACTION })}
                    shape="square"
                    isSelected={widthIndex == 1}
                    onClick={(
                      event:
                        | React.MouseEvent<HTMLButtonElement, MouseEvent>
                        | React.MouseEvent<HTMLButtonElement, MouseEvent>
                    ) => {
                      setWidthIndex(1);
                      setStandardWidthForOverlay(1);
                      onSizeChanged && onSizeChanged(event, 1);
                    }}
                  >
                    M
                  </Button>
                  <Button
                    theme="toggle"
                    className={css({ ...STYLES.SIZES_ACTION })}
                    shape="last"
                    isSelected={widthIndex == 2}
                    onClick={(
                      event:
                        | React.MouseEvent<HTMLButtonElement, MouseEvent>
                        | React.MouseEvent<HTMLButtonElement, MouseEvent>
                    ) => {
                      setWidthIndex(2);
                      setStandardWidthForOverlay(2);
                      onSizeChanged && onSizeChanged(event, 2);
                    }}
                  >
                    L
                  </Button>
                </>
              )}
            </div>
            <div className={css({ ...STYLES.RIGHT_ACTION_CONTAINER })}>
              {pinable && (
                <Button
                  theme="toggle-phantom"
                  isSelected={isPinned}
                  onClick={(
                    event:
                      | React.MouseEvent<HTMLButtonElement, MouseEvent>
                      | React.MouseEvent<HTMLButtonElement, MouseEvent>
                  ) => {
                    setIsPinned(() => {
                      const newPinState = !isPinned;
                      const element1 = placeholderOverlayRef.current as HTMLDivElement;
                      if (newPinState) {
                        const element2 = overlayRef.current as HTMLDivElement;
                        element1.style.width = element2.style.width;
                      } else {
                        element1.style.width = 0 + 'px';
                      }
                      return newPinState;
                    });
                    onPinModeChanged && onPinModeChanged(event, !isPinned);
                  }}
                  iconBefore="pin"
                  aria-label="Pin Button"
                />
              )}
              {closeable && (
                <Button
                  className={css({ ...STYLES.CLOSE })}
                  onClick={(event: any) => {
                    setIsExpanded(true);
                    onClose && onClose({ isExpanded: true, ...event });
                  }}
                  theme="toggle-phantom"
                  iconBefore="close"
                  aria-label="Close Button"
                />
              )}
            </div>
          </div>
          <div className={css({ height: '100%', ...bodyStyle })}>{renderChildrenWithProps(children, {})}</div>
        </div>
        <div
          className={css({ ...STYLES.SLIDER, cursor: isSlidingInProgress ? 'context-menu' : 'default' })}
          draggable
          onDragStart={onDragStart}
          onTouchStart={onDragStart}
          onDragEnd={onDragEnd}
          onTouchEnd={onDragEnd}
        ></div>
      </div>
      {isSlidingInProgress && (
        <div
          data-epo="capture-event"
          className={css({
            position: 'absolute',
            top: 0,
            left: widthRef.current + 7 + 'px',
            width: '100vw',
            height: '100%',
            backgroundColor: 'transparent',
          })}
        ></div>
      )}
    </div>
  );
};
