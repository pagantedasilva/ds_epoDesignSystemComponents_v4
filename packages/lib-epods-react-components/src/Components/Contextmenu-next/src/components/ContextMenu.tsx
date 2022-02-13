import { ForwardedRef, forwardRef } from 'react';
import { ContextMenuProps } from '../types';
import React from 'react';
import { useStyletron } from './../../../../Themes';
import { borderColor, borderRadius, borderStyle, borderWidth } from './../../../../Utilities/utils/Theming';

export const ContextMenu = forwardRef(({
    anchorPoint,
    visible,
    children,
    className,
    closeOnClick = false,
    style,
    ...rest
}: ContextMenuProps, ref: ForwardedRef<HTMLDivElement>) => {
    const [css] = useStyletron();

    const classNames = 'contextmenu ' + className + ' ' + css({
        ...borderColor('var(--epods--color-border-light)'),
        borderStyle: 'solid',
        ...borderWidth('var(--epods--border-width)'),
        ...borderRadius('var(--epods--border-radius)'),
        boxShadow: 'var(--epods--box-shadow-forth-bottom)',
        position: 'fixed',
        minWidth: '200px',
        backgroundColor: 'var(--epods--color-bg-third-elevation)',
        padding: '0px 0px',
        zIndex: 'var(--epods--zindex-context-menu)',
    });

    const menuStyle = {
        ...style,
        left: anchorPoint.x,
        top: anchorPoint.y,
    };

    const _onclick = closeOnClick
        ? {}
        : { onClick: (e: any) => e.stopPropagation() }

    return (
        <>
            {visible && (
                <div
                    {...rest}
                    className={classNames}
                    style={menuStyle}
                    ref={ref}
                    onContextMenu={(e) => e.preventDefault()}
                    {..._onclick}
                >
                    {children}
                </div>
            )}
        </>
    );
});