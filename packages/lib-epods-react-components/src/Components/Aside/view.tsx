import React, { useEffect } from 'react';
import { useStyletron } from 'baseui';
import { Button } from '../Button';
import { STYLES } from './styles';
import { IDummyProps, TPinMode } from './types';

const hasContainerSizes = (sizes: string[] | undefined) =>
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
  containerSizes,
  pinMode,
  closeable = false,
  headerStyle,
  bodyStyle,
  onPinModeChanged,
  onSizeChanged,
  defaultSizeIndex = 0,
  pinable = true,
  minimumOverlayWidth = 200,
  initialOverlayWidth = 500,
  children,
  ...rest
}) => {
  const [css] = useStyletron();
  const { className, ...restWithoutClassName } = rest;
  const [isExpanded, setIsExpanded] = React.useState(defaultIsExpanded);
  const [isPinned, setIsPinned] = React.useState(!pinable || initialPinState(pinMode));

  const defaultSizeValue = Array.isArray(containerSizes) ? defaultSizeIndex > 0 && defaultSizeIndex <= containerSizes.length ? defaultSizeIndex : 0 : 0;

  const [width, setWidth] = React.useState(defaultSizeValue);

  const defaultWidths = ['400px', '800px', '1200px'];
  const isContainerSizeMode = hasContainerSizes(containerSizes);
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const placeholderOverlayRef = React.useRef<HTMLDivElement>(null);
  const resizerRef = React.useRef<HTMLDivElement>(null);
  const overlayAttributes = React.useRef<{ width: number }>();

  if (!children) {
    throw new Error(
      'Aside component needs to have either one of `children` or `bottomGroup` passed as prop.'
    );
  }

  const setStandardWidthForOverlay = (index: number) => {
    if (overlayRef && overlayRef.current) {
      const element = overlayRef.current as HTMLDivElement;
      if (containerSizes && (index < containerSizes?.length)) {
        element.style.width = containerSizes[index];
      }
    }
    if (isPinned) {
      if (placeholderOverlayRef && placeholderOverlayRef.current) {
        const element = placeholderOverlayRef.current as HTMLDivElement;
        if (containerSizes && (index < containerSizes?.length)) {
          element.style.width = containerSizes[index];
        }
      }
    }
  }

  useEffect(() => {
    defaultIsExpanded !== isExpanded && setIsExpanded(defaultIsExpanded);

    console.log('effect 1');
  }, [defaultIsExpanded]);

  useEffect(() => {
    console.log('effect 2', isPinned);

    const onMouseMove = event => {
      const minimum_size = 200;
      let original_width = 0;
      let original_height = 0;
      let original_x = 0;
      let original_y = 0;
      let original_mouse_x = 0;
      let original_mouse_y = 0;

      if (overlayRef && overlayRef.current) {
        const element = overlayRef.current as HTMLDivElement;
        const width = original_width + (event.pageX - original_mouse_x);
        // const height = original_height - (event.pageY - original_mouse_y)
        if (width > minimumOverlayWidth) {
          if (overlayAttributes && overlayAttributes.current) {
            overlayAttributes.current.width = width;
          }
          element.style.width = width - 20 + 'px';
        }
        if (placeholderOverlayRef && placeholderOverlayRef.current) {
          const element1 = placeholderOverlayRef.current as HTMLDivElement;
          const width = (event.pageX - original_mouse_x);
          console.log('placeholder 2', width, element1, isPinned, element1.style.width);
          if (width > minimumOverlayWidth) {
            element1.style.width = (isPinned ? width - 20 : 0) + 'px';
          }
        }
        // if (height > minimum_size) {
        //   element.style.height = height + 'px'
        //   element.style.top = original_y + (event.pageY - original_mouse_y) + 'px'
        // }
      }
    }

    const onMouseUp = event => {
      console.log('mouse up is happening');

      if (overlayRef && overlayRef.current) {
        console.log('remove mouse move')
        window.removeEventListener('mousemove', onMouseMove);
      }
    }

    const onMouseDownFunction = event => {
      event.preventDefault();

      // if (overlayRef && overlayRef.current) {
      //   const element = overlayRef.current;
      //   original_width = parseFloat(getComputedStyle(element, null).getPropertyValue('width').replace('px', ''));
      //   // original_height = parseFloat(getComputedStyle(element, null).getPropertyValue('height').replace('px', ''));
      //   original_x = element.getBoundingClientRect().left;
      //   original_y = element.getBoundingClientRect().top;

      //   console.log('mouse down is happening', original_width, event);

      //   original_mouse_x = event.pageX;
      //   original_mouse_y = event.pageY;
      // }

      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);

      // if (overlayRef && overlayRef.current) {
      //   overlayRef.current.addEventListener('mousemove', onMouseMove);
      //   overlayRef.current.addEventListener('mouseup', onMouseUp);
      // }
      // window.addEventListener('mousemove', resize)
      // window.addEventListener('mouseup', stopResize)
    }

    if (resizerRef && resizerRef.current) {
      // Passing the same reference
      resizerRef.current.addEventListener('mousedown', onMouseDownFunction);
    }

    return () => {
      console.log('removing mouse down');
      resizerRef && resizerRef.current?.removeEventListener('mousedown', onMouseDownFunction);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    }
  }, [resizerRef, isPinned])

  /**
   * To create space for Pin button
   */
  // const asideContainerHeight = {
  //   height: '100%',
  //   border: '1px solid blue',
  // };

  // const sizesButtonSpace = {
  //   paddingLeft: '7px',
  //   paddingRight: '7px',
  // }

  // const asideContainerClassName = isPinned
  //   ? css(asideContainerHeight)
  //   : css({ position: 'relative', width: '0', ...asideContainerHeight });

  const contentShadow = !isExpanded ? '16px 0px 32px rgba(69, 90, 100, 0.3)' : 'none';

  const overShadow = () => {
    return isPinned ? 'none' : contentShadow;
  };

  const cssVersion = 'epo-aside';

  const renderChildrenWithProps = (children: any, props: any) =>
    React.Children.map(children, (child) => {
      if (React.isValidElement(child)) {
        return cloneWithProp(child, { ...props });
      }
      return child;
    });

  console.log('render', isExpanded, width)

  return (
    <div data-epo={cssVersion} style={{ display: 'flex', height: '100%', position: 'relative' }}>
      <div className={
        css({
          ...STYLES.PLACEHOLDER,
          width: !isPinned || !isExpanded
            ? 0
            : containerSizes && Array.isArray(containerSizes)
              ? containerSizes[width]
              : defaultWidths[width],
          // border: '1px red solid'
        }) + ` ${className || ''}	`}
        ref={placeholderOverlayRef}
        data-epo="placeholder"
      >
      </div>
      <div className={css({
        ...STYLES.OVERLAY,
        width: (initialOverlayWidth - 20) + 'px',
        minWidth: minimumOverlayWidth + 'px',
        boxShadow: isExpanded && !isPinned ? '16px 0px 32px rgba(69, 90, 100, 0.3)' : 'none',
        visibility: isExpanded ? 'visible' : 'hidden',
        // top: '200px',
        // border: '1px solid green'
      })}
        ref={overlayRef}
        data-epo="overlay"
      >
        <div >
          <div
            className={css({
              display: 'flex',
              padding: 'var(--epods--space-inset-s)',
              justifyContent: 'space-between',
              alignItems: 'center',
              ...headerStyle,
              // border: '1px solid aliceblue',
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
                      console.log('M active');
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
                      console.log('L active');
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
                      console.log('calling setPin', newPinState);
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

  // return (
  //   <div data-epo={cssVersion} style={{ display: 'flex', border: '1px solid green', height: '100%' }}>
  //     <div className={asideContainerClassName}>
  //       <div
  //         className={
  //           css({
  //             ...STYLES.CONTAINER,
  //             width: isExpanded
  //               ? 'auto'
  //               : containerSizes && Array.isArray(containerSizes)
  //                 ? containerSizes[width]
  //                 : defaultWidths[width],
  //             position: 'relative',
  //             overflow: 'visible',
  //             borderTopColor: 'var(--epods--color-bluegrey-100)',
  //             borderBottomColor: 'var(--epods--color-bluegrey-100)',
  //             borderRightColor: 'var(--epods--color-bluegrey-100)',
  //             borderLeftColor: 'var(--epods--color-bluegrey-100)',
  //             borderStyle: 'solid',
  //             borderWidth: '1px',
  //             boxShadow: overShadow(),
  //             height: '100%',
  //             border: '1px red solid'
  //           }) + ` ${className || ''}	`
  //         }
  //         {...restWithoutClassName}
  //         ref={overlayRef}>
  //         {!isExpanded && (
  //           <>
  //             <div
  //               className={css({
  //                 display: 'flex',
  //                 padding: 'var(--epods--space-inset-s)',
  //                 justifyContent: 'space-between',
  //                 alignItems: 'center',
  //                 ...headerStyle,
  //               })}
  //             >
  //               <div>
  //                 {isContainerSizeMode && (
  //                   <>
  //                     <Button
  //                       className={css(sizesButtonSpace)}
  //                       theme="toggle"
  //                       shape="first"
  //                       isSelected={width == 0}
  //                       onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
  //                         setWidth(0);
  //                         onSizeChanged && onSizeChanged(event, 0);
  //                       }}
  //                     >
  //                       S
  //                     </Button>
  //                     <Button
  //                       theme="toggle"
  //                       className={css(sizesButtonSpace)}
  //                       shape="square"
  //                       isSelected={width == 1}
  //                       onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
  //                         setWidth(1);
  //                         onSizeChanged && onSizeChanged(event, 1);
  //                       }}
  //                     >
  //                       M
  //                     </Button>
  //                     <Button
  //                       theme="toggle"
  //                       className={css(sizesButtonSpace)}
  //                       shape="last"
  //                       isSelected={width == 2}
  //                       onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
  //                         setWidth(2);
  //                         onSizeChanged && onSizeChanged(event, 2);
  //                       }}
  //                     >
  //                       L
  //                     </Button>
  //                   </>
  //                 )}
  //               </div>
  //               <div className={css({ display: 'flex', alignItems: 'center' })}>
  //                 {pinable && (
  //                   <Button
  //                     theme="toggle-phantom"
  //                     isSelected={isPinned}
  //                     onClick={(event: React.MouseEvent<HTMLButtonElement, MouseEvent> | React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
  //                       setIsPinned(!isPinned);
  //                       onPinModeChanged && onPinModeChanged(event, !isPinned)
  //                     }}
  //                     iconBefore="pin"
  //                   />
  //                 )}
  //                 {closeable && (
  //                   <Button
  //                     style={{
  //                       marginTop: '4px',
  //                       marginBottom: '4px',
  //                       marginRight: '4px',
  //                       marginLeft: 'auto',
  //                     }}
  //                     onClick={(event: any) => {
  //                       setisExpanded(true);
  //                       onClose && onClose({ isExpanded: true, ...event });
  //                     }}
  //                     theme="toggle-phantom"
  //                     iconBefore="close"
  //                   />
  //                 )}
  //               </div>
  //             </div>
  //             <div className={css({ height: '100%', ...bodyStyle })}>
  //               {renderChildrenWithProps(children, {})}
  //             </div>
  //           </>
  //         )}
  //       </div>
  //     </div>
  //     <div className={css({ ...STYLES.DRAGGABLE_ELEMENT, width: !isExpanded ? STYLES.DRAGGABLE_ELEMENT.width : 0 })} ref={resizerRef}></div>
  //   </div>
  // );
};
