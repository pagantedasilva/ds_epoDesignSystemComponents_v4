import React, { ForwardedRef, forwardRef } from 'react';
import meta from '../../../../meta-data.json';
import { useStyletron } from '../../../../Themes';
import { borderColor, borderRadius, borderWidth } from '../../../../Utilities/utils/Theming';
import { ContextMenuFontSize } from '../../styles';
import { ContextMenuProps } from '../../types';

const getMenuClassNames = (css, className) =>
  'contextmenu ' +
  className +
  ' ' +
  css({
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

const getMenuStyle = (style, isTruncated, size) => ({
  ...(style as any),
  padding: `var(--epods--contextmenu-padding)`,
  fontSize: ContextMenuFontSize[size],
  overflow: 'initial',
  whiteSpace: isTruncated ? 'nowrap' : 'normal',
  textOverflow: isTruncated ? 'ellipsis' : 'clip',
});

const getInlineStyle = (anchorPoint) => ({
  left: anchorPoint.x,
  top: anchorPoint.y,
});

export const ContextMenu = forwardRef(
  (
    {
      anchorPoint,
      visible,
      children,
      className,
      closeOnClick = false,
      size = 'default',
      style,
      textDisplayMode = 'wrapped',
      ...rest
    }: ContextMenuProps,
    ref: ForwardedRef<HTMLDivElement>
  ) => {
    const [css] = useStyletron();
    const isTruncated = textDisplayMode === 'truncated';

    const classNames = getMenuClassNames(css, className);
    const menuStyle = getMenuStyle(style, isTruncated, size);
    const menuStyleInline = getInlineStyle(anchorPoint);

    const handleClick = closeOnClick ? {} : { onClick: (e: any) => e.stopPropagation() };

    if (!visible) return null;

    return (
      <div
        data-epo={`epo-contextmenu-${meta.version}`}
        className={`${classNames} ${css(menuStyle)}`}
        style={menuStyleInline}
        ref={ref}
        onContextMenu={(e) => e.preventDefault()}
        {...rest}
        {...handleClick}
      >
        {children}
      </div>
    );
  }
);
