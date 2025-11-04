import { DndContext, useDraggable } from '@dnd-kit/core';
import { Coordinates } from '@dnd-kit/utilities';
import { mergeOverrides } from 'baseui';
import { Modal, CLOSE_SOURCE } from 'baseui/modal';
import React, { useCallback, useMemo, useRef, useState } from 'react';
import { styled, useStyletron } from '../../Themes';
import { MIcon } from '../Icon';
import { overrides as customOverrides } from './overrides';
import { dialogHeaderIconStyles, dialogHeaderTextStyles } from './styles';
import { IDummyProps } from './types';
import { focusRingInset } from '../../Themes/base/focusRing';
import { StyleObject } from 'styletron-react';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const myRef = useRef<any>();
  const [{ x, y }, setCoordinates] = useState<Coordinates>({ x: 0, y: 0 });

  const handleDragEnd = useCallback(({ delta }) => {
    setCoordinates(({ x, y }) => ({
      x: x + delta.x,
      y: y + delta.y,
    }));
  }, []);

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <DialogComponent {...props} ref={ref} myRef={myRef} top={y} left={x} />
      <span ref={myRef}></span>
    </DndContext>
  );
});

const DialogComponent = React.forwardRef((props: IDummyProps & { top: number; left: number; myRef: any }, ref: any) => {
  const {
    kind = 'neutral',
    icon,
    overrides,
    size,
    layout,
    isDraggable = false,
    displayHeaderIcon = true,
    onClose,
    top,
    left,
    myRef,
    focusLock,
    headerProps,
    isModal = true,
    ...rest
  } = props;

  const [css]: any = useStyletron();

  const iconColor: any = {
    info: 'var(--epods--color-signal-info-icon)',
    positive: 'var(--epods--color-signal-success-icon)',
    success: 'var(--epods--color-signal-success-icon)',
    warning: 'var(--epods--color-signal-warning-icon)',
    negative: 'var(--epods--color-signal-error-icon)',
    error: 'var(--epods--color-signal-error-icon)',
    neutral: 'var(--epods--dialog-header-icon-color)',
    default: 'var(--epods--dialog-header-icon-color)',
  };
  const _icon: any = {
    negative: 'error',
    error: 'error',
    positive: 'check_circle',
    success: 'check_circle',
    warning: 'warning',
    info: 'info',
    neutral: 'chat_bubble',
    default: 'chat_bubble',
  };

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: 'draggable-dialog',
  });

  const dragStyles = useMemo(
    () => ({
      transform: `translate3d(${left + (transform?.x ?? 0)}px, ${top + (transform?.y ?? 0)}px, 0)`,
      position: 'fixed',
    }),
    [top, left, transform, isDragging]
  );

  const handleClose = (args: { closeSource?: any }) => {
    if (onClose) {
      if (isModal || args.closeSource !== CLOSE_SOURCE.backdrop) {
        onClose(args.closeSource);
      }
    }
  };

  const Header = () => (
    <DialogHeader {...headerProps}>
      {displayHeaderIcon && (
        <div className={css(dialogHeaderIconStyles(size))}>
          {icon && typeof icon == 'string' ? (
            <MIcon icon={icon} size={'var(--epods--dialog-header-icon-size)'} color={iconColor[kind]} />
          ) : (
            icon
          )}
          {!icon && <MIcon icon={_icon[kind]} size={'var(--epods--dialog-header-icon-size)'} color={iconColor[kind]} />}
        </div>
      )}
      <div className={css(dialogHeaderTextStyles(props))}>{props.header}</div>
    </DialogHeader>
  );

  return (
    <Modal
      {...rest}
      size={layout}
      ref={ref}
      focusLock={focusLock ?? (isModal !== false && (isModal ?? true))}
      onClose={handleClose}
      overrides={
        overrides
          ? mergeOverrides(customOverrides(props, setNodeRef, dragStyles), overrides as any)
          : customOverrides(props, setNodeRef, dragStyles)
      }
      mountNode={props.mountNode || myRef.current}
    >
      {!props.hideHeader &&
        (isDraggable ? (
          <div
            {...listeners}
            {...attributes}
            className={css({ cursor: 'move', ':focus': { ...focusRingInset } })}
            data-testid="draggable-dialog"
          >
            <Header />
          </div>
        ) : (
          <Header />
        ))}
      {props.children}
    </Modal>
  );
});

const DialogHeader = styled<'div', { $style?: StyleObject }>('div', ({ $style }) => {
  return {
    display: 'flex',
    alignItems: 'center',
    paddingTop: 'var(--epods--dialog-top-header-padding)',
    paddingRight: 'var(--epods--dialog-right-header-padding)',
    paddingBottom: 'var(--epods--dialog-bottom-header-padding)',
    paddingLeft: 'var(--epods--dialog-left-header-padding)',
    marginBottom: 'var(--epods--dialog-bottom-header-margin)',
    ...$style,
  };
});

export const DialogBody = styled('div', () => {
  return {
    borderTopWidth: 'var(--epods--dialog-header-separator-width)',
    borderTopStyle: 'solid',
    borderTopColor: 'var(--epods--dialog-separator-border-color)',
    paddingTop: 'var(--epods--dialog-top-body-padding)',
    paddingRight: 'var(--epods--dialog-right-body-padding)',
    paddingBottom: 'var(--epods--dialog-bottom-body-padding)',
    paddingLeft: 'var(--epods--dialog-left-body-padding)',
  };
});

export const DialogFooter = styled('div', () => {
  return {
    borderTopWidth: '1px',
    borderTopStyle: 'solid',
    borderTopColor: 'var(--epods--dialog-separator-border-color)',
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 'var(--epods--dialog-footer-margin)',
    paddingTop: 'var(--epods--dialog-top-footer-padding)',
    paddingRight: 'var(--epods--dialog-right-footer-padding)',
    paddingBottom: 'var(--epods--dialog-bottom-footer-padding)',
    paddingLeft: 'var(--epods--dialog-left-footer-padding)',
    width: '100%',
  };
});

/*********************************************************************/
/*********************************************************************/
/*********************************************************************/
/*																	 */
/*	   New view with included footer ready for the DS version 4.1	 */
/*							DO NOT DELETE							 */
/*	  When DS v4.0 ready replace the view from above with this one	 */
/*********************************************************************/
/*********************************************************************/
/*********************************************************************/

// import React from 'react';
// import { Modal } from 'baseui/modal';
// import { IDummyProps } from './types';
// import { overrides as customOverrides } from './overrides';
// import { styled, useStyletron } from '../../Themes';
// import { MIcon } from '../Icon';
// import { dialogHeaderIconStyles, dialogHeaderTextStyles, dialogFooterStyles } from './styles';
// import { mergeOverrides } from 'baseui';

// export const View = React.forwardRef((props: IDummyProps, ref: any) => {
//     const { kind = 'neutral', icon,  overrides, size, layout, ...rest } = props;
//     const [css]: any = useStyletron();
//     const iconColor: any = {
//         info: 'var(--epods--color-signal-info-icon)',
//         positive: 'var(--epods--color-signal-success-icon)',
//         success: 'var(--epods--color-signal-success-icon)',
//         warning: 'var(--epods--color-signal-warning-icon)',
//         negative: 'var(--epods--color-signal-error-icon)',
//         error: 'var(--epods--color-signal-error-icon)',
//         neutral: 'var(--epods--color-text-ds-blue)',
//         default: 'var(--epods--color-text-ds-blue)',
//     };
//     const _icon: any = {
//         negative: 'error',
//         error: 'error',
//         positive: 'check_circle',
//         success: 'check_circle',
//         warning: 'warning',
//         info: 'info',
//         neutral: 'chat_bubble',
//         default: 'chat_bubble',
//     };

//     const myRef = React.useRef<any>();

//     const DialogComponent = () => {
//         return (
//             <div>
//                 <Modal
//                     {...rest}
//                     size={layout}
//                     ref={ref}
//                     overrides={
//                         overrides ? mergeOverrides(customOverrides(props), overrides as any) : customOverrides(props)
//                     }
//                     unstable_ModalBackdropScroll={true}
//                     mountNode={myRef.current}
//                 >
//                     {!props.hideHeader && (
//                         <DialogHeader>
//                             <div className={css(dialogHeaderIconStyles(size))}>
//                                 {icon && typeof icon == 'string' ? (
//                                     <MIcon
//                                         icon={icon}
//                                         size={'var(--epods--dialog-header-icon-size)'}
//                                         color={iconColor[kind]}
//                                     />
//                                 ) : (
//                                     icon
//                                 )}
//                                 {!icon && (
//                                     <MIcon
//                                         icon={_icon[kind]}
//                                         size={'var(--epods--dialog-header-icon-size)'}
//                                         color={iconColor[kind]}
//                                     />
//                                 )}
//                             </div>
//                             <div className={css(dialogHeaderTextStyles(props))}>{props.header}</div>
//                         </DialogHeader>
//                     )}
//                     {props.children}
//                     {props.footer && <div className={css(dialogFooterStyles(props))}>{props.footer}</div>}
//                 </Modal>
//             </div>
//         );
//     };
//     return (
//         <>
//             <DialogComponent />
//             <span ref={myRef}></span>
//         </>
//     );
// });

// const DialogHeader = styled('div', () => {
//     return {
//         display: 'flex',
//         alignItems: 'center',
//         marginBottom: 'var(--epods--space-inset-s)',
//     };
// });
