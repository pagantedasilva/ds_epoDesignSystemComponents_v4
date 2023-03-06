import React, { useEffect } from 'react';
import { useStyletron } from 'baseui';
import { Button } from '../Button';
import { STYLES } from './styles';
import { IDummyProps, TPinMode } from './types';

const hasContainerSizes = (sizes: number[] | undefined) =>
  Array.isArray(sizes) && sizes.length === 3;

const initialPinState = (pinMode: TPinMode) => {
  return pinMode ? pinMode.default : false;
};

const cloneWithProp = (
  child: React.ReactElement<any, string | React.JSXElementConstructor<any>>,
  prop: any
) => React.cloneElement(child, { ...prop });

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
  children,
  ...rest
}) => {
  const [css] = useStyletron();
  const { className, ...restWithoutClassName } = rest;
  const [isExpanded, setIsExpanded] = React.useState(defaultIsExpanded);
  const [isPinned, setIsPinned] = React.useState(!pinable || initialPinState(pinMode));

  const defaultSizeValue = Array.isArray(containerSizes) ? defaultSizeIndex > 0 && defaultSizeIndex <= containerSizes.length ? defaultSizeIndex : 0 : 0;

  const [width, setWidth] = React.useState(defaultSizeValue);

  const defaultWidths = [400, 800, 1200];
  const isContainerSizeMode = hasContainerSizes(containerSizes);
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const placeholderOverlayRef = React.useRef<HTMLDivElement>(null);
  const resizerRef = React.useRef<HTMLDivElement>(null);

  if (!children) {
    throw new Error(
      'Aside component needs to have either one of `children` or `bottomGroup` passed as prop.'
    );
  }

  const setStandardWidthForOverlay = (index: number) => {
    if (overlayRef && overlayRef.current) {
      const element = overlayRef.current as HTMLDivElement;
      if (containerSizes && (index < containerSizes?.length)) {
        element.style.width = containerSizes[index] + 'px';
      }
    }
    if (placeholderOverlayRef && placeholderOverlayRef.current) {
      const element = placeholderOverlayRef.current as HTMLDivElement;
      if (containerSizes && (index < containerSizes?.length)) {
        element.style.width = (isPinned ? containerSizes[index] : 0) + 'px';
      }
    }
  }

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

  useEffect(() => {
    const onMouseMove = event => {
      if (overlayRef && overlayRef.current) {
        const overlayElement = overlayRef.current as HTMLDivElement;
        const width = event.changedTouches && event.changedTouches.length ? event.changedTouches[0].pageX : event.pageX;

        if (width > minimumOverlayWidth) {
          overlayElement.style.width = width + 'px';
        }
        if (placeholderOverlayRef && placeholderOverlayRef.current) {
          const placeholderElement = placeholderOverlayRef.current as HTMLDivElement;
          const width = event.changedTouches && event.changedTouches.length ? event.changedTouches[0].pageX : event.pageX;
          if (width > minimumOverlayWidth) {
            placeholderElement.style.width = (isPinned ? width : 0) + 'px';
          }
        }
        setWidth(-1);
        onWidthChanged && onWidthChanged(width);
      }
    }

    const onMouseUp = () => {
      if (overlayRef && overlayRef.current) {
        (overlayRef.current as HTMLDivElement).style.cursor = 'default';

        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('touchmove', onMouseMove);
      }
    }

    const onMouseDownFunction = event => {
      event.preventDefault();

      const element = overlayRef.current as HTMLDivElement
      element.style.cursor = 'ew-resize';

      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('touchmove', onMouseMove);

      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('touchend', onMouseUp);
    }

    if (resizerRef && resizerRef.current) {
      resizerRef.current.addEventListener('mousedown', onMouseDownFunction);
      resizerRef.current.addEventListener('touchstart', onMouseDownFunction);
    }

    return () => {
      resizerRef && resizerRef.current?.removeEventListener('mousedown', onMouseDownFunction);
      resizerRef && resizerRef.current?.removeEventListener('touchstart', onMouseDownFunction);

      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onMouseMove);

      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchend', onMouseUp);
    }
  }, [resizerRef, isPinned])

  const cssVersion = 'epo-aside';

  const renderChildrenWithProps = (children: any, props: any) =>
    React.Children.map(children, (child) => {
      if (React.isValidElement(child)) {
        return cloneWithProp(child, { ...props });
      }
      return child;
    });

  return (
    <div data-epo={cssVersion} className={css({ ...STYLES.CONTAINER })} {...restWithoutClassName}>
      <div className={
        css({
          ...STYLES.PLACEHOLDER,
          width: (!isExpanded || !isPinned
            ? 0
            : (initialOverlayWidth || containerSizes && Array.isArray(containerSizes)
              ? containerSizes[width]
              : defaultWidths[width])) + 'px',
        }) + ` ${className || ''}	`}
        ref={placeholderOverlayRef}
        data-epo="placeholder"
      >
      </div>
      <div className={css({
        ...STYLES.OVERLAY,
        width: (initialOverlayWidth || containerSizes[0] || defaultWidths[0]) + 'px',
        minWidth: minimumOverlayWidth + 'px',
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
                    isSelected={width == 0}
                    onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                      setWidth(0);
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
                    isSelected={width == 1}
                    onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                      setWidth(1);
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
                    isSelected={width == 2}
                    onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
                      setWidth(2);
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
                  onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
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
                />
              )}
            </div>
          </div>
          <div className={css({ height: '100%', ...bodyStyle })}>
            {renderChildrenWithProps(children, {})}
          </div>
        </div>
        <div className={css({ ...STYLES.SLIDER })} ref={resizerRef}></div>
      </div>
    </div >
  );
};
