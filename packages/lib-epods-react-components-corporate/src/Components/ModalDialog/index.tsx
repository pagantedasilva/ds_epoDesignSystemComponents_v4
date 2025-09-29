import React from 'react';

import {
  Dialog as BaseDialog,
  DialogBody as BaseDialogBody,
  DialogFooter as BaseDialogFooter,
} from '@epo/epods-react-components/lib/Components/Dialog';
import { HeaderIcon } from './styles';
import { ModalDialogProps, SizeMap } from './types';

export const ModalDialog = React.forwardRef((props: ModalDialogProps, ref) => {
  const { children, size = 'large', icon, displayHeaderIcon, ...rest } = props;

  return (
    <BaseDialog
      {...rest}
      ref={ref}
      headerEllipsis={false}
      size={SizeMap[size]}
      icon={HeaderIcon(size, icon)}
      displayHeaderIcon={!!icon && displayHeaderIcon}
    >
      {children}
    </BaseDialog>
  );
});

export const ModalFooter = BaseDialogFooter;
export const ModalBody = BaseDialogBody;

/* export const DialogFooter = styled('div', () => {
    return {
        borderTopWidth: '1px',
        borderTopStyle: 'solid',
        borderTopColor: 'var(--epods--color-bluegrey-500)',
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingTop: 'var(--epods--dialog-top-footer-padding)',
        paddingRight: 'var(--epods--dialog-right-footer-padding)',
        paddingBottom: 'var(--epods--dialog-bottom-footer-padding)',
        paddingLeft: 'var(--epods--dialog-left-footer-padding)',
        width: '100%',
        gap: 'var(--epods--space-inset-s)'
    };
}); */

/* export const DialogHeader = styled('div', ({ $theme }: any) => {
    return {
        display: 'flex',
        alignItems: 'center',
        marginBottom: 'var(--epods--space-inset-s)',
        paddingTop: 'var(--epods--dialog-top-header-padding)',
        paddingRight: 'var(--epods--dialog-right-header-padding)',
        paddingBottom: 'var(--epods--dialog-bottom-header-padding)',
        paddingLeft: 'var(--epods--dialog-left-header-padding)',
    };
}); */

/* export const DialogHeader = (props) => {
    const { icon, size, onClose } = props

    const [css] = useStyletron();
    return (
        <div className={css({
            display: 'flex',
            alignItems: 'center',
            marginBottom: 'var(--epods--space-inset-s)',
            paddingTop: 'var(--epods--dialog-top-header-padding)',
            paddingRight: 'var(--epods--dialog-right-header-padding)',
            paddingBottom: 'var(--epods--dialog-bottom-header-padding)',
            paddingLeft: 'var(--epods--dialog-left-header-padding)',
        })}>
            <div>
                <div className={css(dialogHeaderIconStyles(size))}>
                    {icon && typeof icon == 'string' ? (
                        <MIcon
                            icon={icon}
                            size={'var(--epods--dialog-header-icon-size)'}
                            color={"var(--epods--color-text-ds-blue)"}
                        />
                    ) : (
                        icon
                    )}
                    {!icon && (
                        <MIcon
                            icon={"var(--epods--color-text-ds-blue)"}
                            size={'var(--epods--dialog-header-icon-size)'}
                            color={"var(--epods--color-text-ds-blue)"}
                        />
                    )}
                </div>
                <div className={css(dialogHeaderTextStyles(props) as any)}>{props.header}</div>
            </div>
            <div onClick={(e) => { onClose && onClose(e) }}>
                X
            </div>
        </div>)
} */
