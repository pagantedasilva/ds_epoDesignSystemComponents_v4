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

export const SidebarItem: ComponentWithAs<any, SidebarItemProps> = ({
  as = 'a',
  hasTooltip = true,
  isCollapsible = true,
  icon,
  isactive,
  isFocused,
  autoFocusOnActive = false,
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
        return 'var(--epods--color-red-400)';
      default:
        return 'inherit';
    }
  };

  useEffect(() => {
    if (!autoFocusOnActive) {
      return;
    }
    if (isactive === 'true') {
      itemRef.current?.focus();
    }
  }, [isactive, autoFocusOnActive]);

  useEffect(() => {
    isFocused && itemRef.current?.focus();
  }, [isFocused]);

  const Item: React.FC = (props) => (
    <Component
      ref={itemRef}
      icon={icon}
      isactive={isactive}
      size={size}
      icononly={isCollapsible ? isCollapsible?.toString() : 'false'}
      {...(isactive === 'true' ? { 'aria-current': 'location' } : {})}
      data-epo="epo-sidebar-item"
      // TODO: we should be using a tooltip, but meanwhile, this
      // provides some help for mouse users.
      {...props} // {...(isCollapsed ? { title: children } : {})}
      {...rest}
      className={className}
    >
      {icon && typeof icon == 'string' ? (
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
        // a11y-todo: ...if isCollapsed then add class "sr-only")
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

  if (hasTooltip && isCollapsed && isCollapsible) {
    return (
      <Tooltip content={children} placement="right">
        <div data-testid='tooltip-sidebar-item'>
          <Item />
        </div>
      </Tooltip>
    );
  }

  return <Item />;
};
