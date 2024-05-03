import React from "react"
import { styled, useStyletron } from '@epo/epods-react-components-neutral/src/Themes';

import { Dialog as BaseDialog, DialogProps as BaseDialogProps, DialogFooter as BaseDialogFooter } from '@epo/epods-react-components-neutral/src/Components/Dialog';
import { css } from "@storybook/theming";
import { dialogHeaderIconStyles, dialogHeaderTextStyles } from "@epo/epods-react-components-neutral/src/Components/Dialog/styles";
import { MIcon } from "@epo/epods-react-components-neutral/src/Components/Icon";

export type DialogProps = Omit<Omit<BaseDialogProps, 'kind'>, 'hideHeader'>
    & { size: 'default' | 'compact' }

export const Dialog = React.forwardRef((props: DialogProps, ref) => {
    const { children, ...rest } = props
    const [css] = useStyletron();

    return (<BaseDialog {...rest} ref={ref} hideHeader={false} >
        {children}
    </BaseDialog>)
})

export const DialogFooter = BaseDialogFooter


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

export const DialogBody = styled('div', () => {
    return {
        borderTopWidth: 'var(--epods--dialog-header-separator-width)',
        borderTopStyle: 'solid',
        borderTopColor: 'var(--epods--color-bluegrey-500)',
        paddingTop: 'var(--epods--dialog-top-body-padding)',
        paddingRight: 'var(--epods--dialog-right-body-padding)',
        paddingBottom: 'var(--epods--dialog-bottom-body-padding)',
        paddingLeft: 'var(--epods--dialog-left-body-padding)',
    }
})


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