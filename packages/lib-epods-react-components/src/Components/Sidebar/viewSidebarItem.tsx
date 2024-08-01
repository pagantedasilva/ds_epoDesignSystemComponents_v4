import { styled, useStyletron } from 'baseui';
import React, { useEffect } from 'react';
import { StyletronComponent } from 'styletron-react';
import { SidebarItemProps } from '.';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { ComponentWithAs } from '../../Utilities/types/As';
import { MIcon } from '../Icon';
import { Tooltip } from '../Tooltip';
import { STYLES, SidebarSizes, itemStyles } from './styles';
import { SidebarContext } from './utils';

export const StyledSidebarItem = styled<'a', SidebarItemProps, typeof Theme>('a', itemStyles);

export const StyledSidebarItemAsButton = styled<'button', SidebarItemProps, typeof Theme>('button', itemStyles);
export const renderAsButtonOrNot = (as: string | React.ComponentClass<any, any> | React.FunctionComponent<any>) =>
  as === 'button' ? StyledSidebarItemAsButton : styled<any, SidebarItemProps, typeof Theme>(as, itemStyles);

const Item: React.FC<any> = ({
  Component,
  itemRef,
  icon,
  isactive,
  size,
  isCollapsible,
  isCollapsed,
  children,
  colorScheme,
  className,
  hasSubitems,
  css,
  ...rest
}) => (
  <Component
    ref={itemRef}
    icon={icon}
    isactive={isactive}
    size={size}
    icononly={isCollapsible ? isCollapsible?.toString() : 'false'}
    {...(isactive === 'true' ? { 'aria-current': 'location' } : {})}
    data-epo="epo-sidebar-item"
    {...rest}
    className={className}
  >
    {icon && typeof icon === 'string' ? (
      <MIcon
        icon={icon}
        size={'x-small'}
        className={css({
          ...STYLES.ICON,
          height: `${SidebarSizes[size || 'default'].lineHeight} !important` || 'var(--epods--line-height-h5)',
          lineHeight: SidebarSizes[size || 'default'].lineHeight || 'var(--epods--line-height-h5)',
          ...(isCollapsed ? {} : STYLES.ICON_WITH_TEXT),
          color: colorScheme(),
        })}
      />
    ) : null}

    {icon && typeof icon !== 'string' ? (
      <div
        className={css({
          ...STYLES.ICON,
          height: `${SidebarSizes[size || 'default'].lineHeight} !important` || 'var(--epods--line-height-h5)',
          lineHeight: SidebarSizes[size || 'default'].lineHeight || 'var(--epods--line-height-h5)',
          ...(isCollapsed ? {} : STYLES.ICON_WITH_TEXT),
          color: colorScheme(),
        })}
      >
        {icon}
      </div>
    ) : null}

    <div
      className={`${isCollapsed && isCollapsible && 'sr-only'} ${css({
        ...STYLES.LABEL,
        flexGrow: '1',
        color: colorScheme(),
      })}`}
    >
      {children}
    </div>

    {hasSubitems && (
      <MIcon
        icon="navigate_next"
        className={css(
          isCollapsed
            ? {
                position: 'absolute',
                right: '2px',
              }
            : {}
        )}
      />
    )}
  </Component>
);

export const SidebarItem: ComponentWithAs<any, SidebarItemProps> = ({
  as = 'a',
  hasTooltip = true,
  isCollapsible = true,
  icon,
  isactive,
  isFocused,
  children,
  size = 'default',
  isContentPushed,
  asOverlay,
  hasSubitems,
  className,
  color,
  ...rest
}) => {
  const [css] = useStyletron();
  const { isCollapsed } = React.useContext(SidebarContext);
  const Component: StyletronComponent<any, any> = as === 'a' ? StyledSidebarItem : renderAsButtonOrNot(as);

  const itemRef = React.useRef<any>();

  const colorScheme = () => {
    switch (color) {
      case 'error':
        return 'var(--epods--color-signal-error-text)';
      case 'warning':
        return 'var(--epods--color-signal-warning-text)';
      case 'success':
        return 'var(--epods--color-signal-success-text)';
      case 'info':
        return 'var(--epods--color-signal-info-text)';
      default:
        return 'inherit';
    }
  };

  useEffect(() => {
    if (isactive == 'true') {
      itemRef.current?.focus();
    }
  }, [isactive]);

  useEffect(() => {
    isFocused && itemRef.current?.focus();
  }, [isFocused]);

  const itemProps = {
    Component,
    itemRef,
    icon,
    isactive,
    size,
    isCollapsible,
    isCollapsed,
    children,
    colorScheme,
    className,
    hasSubitems,
    css,
    ...rest,
  };

  if (hasTooltip && isCollapsed && isCollapsible) {
    return (
      <Tooltip content={children} placement="right">
        <div>
          <Item {...itemProps} />
        </div>
      </Tooltip>
    );
  }

  return <Item {...itemProps} />;
};
