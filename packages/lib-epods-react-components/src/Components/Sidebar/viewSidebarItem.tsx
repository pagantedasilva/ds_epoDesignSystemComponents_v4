import { styled, useStyletron } from 'baseui';
import React from 'react';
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

type ItemProps = SidebarItemProps & {
  isCollapsed: boolean;
  css: ReturnType<typeof useStyletron>[0];
  children: React.ReactNode;
  autoFocusOnActive: boolean;
  isFocused?: boolean;
  as: any;
  color?: string;
};

const Item: React.FC<ItemProps> = ({
  autoFocusOnActive,
  isFocused,
  as = 'a',
  color,
  icon,
  isActive,
  isactive,
  icononly,
  size = 'default',
  isCollapsible,
  className,
  hasSubitems,
  isCollapsed,
  children,
  css,
  ...rest
}) => {
  const itemRef = React.useRef<any>();

  const Component: StyletronComponent<any, any> = as === 'a' ? StyledSidebarItem : renderAsButtonOrNot(as);

  const colorScheme = () => {
    if (color === 'error') {
      return 'var(--epods--color-red-400)';
    }
    return 'inherit';
  };

  React.useEffect(() => {
    if (!autoFocusOnActive) {
      return;
    }
    if (isActive || isactive === 'true') {
      itemRef.current?.focus();
    }
  }, [isActive, isactive, autoFocusOnActive]);

  React.useEffect(() => {
    isFocused && itemRef.current?.focus();
  }, [isFocused]);

  React.useEffect(() => {
    const deprecatedProps: { [key: string]: { present: boolean; replacement: string } } = {
      icononly: { present: !!icononly, replacement: 'iconOnly' },
      isactive: { present: !!isactive, replacement: 'isActive' },
    };

    for (const key in deprecatedProps) {
      const { present, replacement } = deprecatedProps[key];

      if (present) {
        console.warn(`[Deprecated]: '${key}' property is deprecated. Use ${replacement} instead.`);
      }
    }
  }, []);

  return (
    <Component
      ref={itemRef}
      icon={icon}
      isActive={isActive}
      isactive={isactive}
      size={size}
      iconOnly={isCollapsible && isCollapsible.toString()}
      icononly={isCollapsible ? isCollapsible.toString() : 'false'}
      {...(isActive || isactive === 'true' ? { 'aria-current': 'location' } : {})}
      data-epo="epo-sidebar-item"
      className={className}
      {...rest}
    >
      {/* icon rendering */}
      {icon && typeof icon === 'string' ? (
        <MIcon
          icon={icon}
          size="x-small"
          className={css({
            ...STYLES.ICON,
            height: `${SidebarSizes[size || 'default'].lineHeight || 'var(--epods--line-height-h5)'} !important`,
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
            height: `${SidebarSizes[size || 'default'].lineHeight || 'var(--epods--line-height-h5)'} !important`,
            lineHeight: SidebarSizes[size || 'default'].lineHeight || 'var(--epods--line-height-h5)',
            ...(isCollapsed ? {} : STYLES.ICON_WITH_TEXT),
            color: colorScheme(),
          })}
        >
          {icon}
        </div>
      ) : null}

      {/* label */}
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
        <MIcon icon="navigate_next" className={css(isCollapsed ? { position: 'absolute', right: '2px' } : {})} />
      )}
    </Component>
  );
};

export const SidebarItem: ComponentWithAs<any, SidebarItemProps> = ({
  hasTooltip = true,
  isCollapsible = true,
  autoFocusOnActive = false,
  as = 'a',
  children,
  ...rest
}) => {
  const { isCollapsed } = React.useContext(SidebarContext);
  const [css] = useStyletron();

  const item = (
    <Item
      isCollapsed={isCollapsed}
      isCollapsible={isCollapsible}
      autoFocusOnActive={autoFocusOnActive}
      as={as}
      css={css}
      {...rest}
    >
      {children}
    </Item>
  );

  if (hasTooltip && isCollapsed && isCollapsible) {
    return (
      <Tooltip content={children} placement="right">
        <div data-testid="tooltip-sidebar-item">{item}</div>
      </Tooltip>
    );
  }

  return item;
};
