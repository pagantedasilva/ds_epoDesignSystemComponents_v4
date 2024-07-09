import { ForwardedRef, forwardRef } from 'react';
import { ContextMenuProps } from '../types';
import React from 'react';
import { useStyletron, StyleObject } from './../../../../Themes';
import * as meta from '../../../../meta-data.json';
import { borderColor, borderRadius, borderStyle, borderWidth } from './../../../../Utilities/utils/Theming';
import { ContextMenuFontSize, ContextMenuStyle } from '../../styles';

export const ContextMenu = forwardRef(({
    anchorPoint,
    visible,
    children,
    className,
    closeOnClick = false,
    size = "default",
    style,
    textDisplayMode = 'truncated',
    zIndex = 'var(--epods--zindex-context-menu)',
    ...rest
}: ContextMenuProps, ref: ForwardedRef<HTMLDivElement>) => {
    const [css] = useStyletron();
    const isTruncated = textDisplayMode === 'truncated';
    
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
        zIndex,
    });

    const menuStyle: StyleObject = {
        ...style as any,
        padding: `var(--epods--contextmenu-padding)`,
        fontSize: ContextMenuFontSize[size],
        overflow: isTruncated ? 'hidden' : 'initial',
        whiteSpace: isTruncated ? 'nowrap' : 'normal',
        textOverflow: isTruncated ? 'ellipsis' : 'clip',
    };

    const menuStyleInline = {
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
                    data-epo={`epo-contextmenu-${meta.version}`}
                    className={`${classNames} ${css(menuStyle)}`}
                    style={menuStyleInline}
                    ref={ref}
                    onContextMenu={(e) => e.preventDefault()}
                    {...rest}
                    {..._onclick}
                >
                    {children}
                </div>
            )}
        </>
    );
});