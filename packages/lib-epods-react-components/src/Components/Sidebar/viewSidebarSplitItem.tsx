import { mergeOverrides, useStyletron } from 'baseui';
import React, { useMemo, useState, useCallback, HTMLAttributes } from 'react';
import { focusRingInset } from '../../Themes/base/focusRing';
import { ComponentWithAs } from '../../Utilities/types/As';
import { Button } from '../Button';
import { MIcon } from '../Icon';
import { Popover, StatefulPopover } from '../Popover';
import { TRIGGER_TYPE, PLACEMENT } from 'baseui/popover';
import { Tooltip } from '../Tooltip';
import { STYLES, SidebarSizes, SplitItemSizes, getSidebarSplitItemStyles, getSize } from './styles';
import { SidebarContext } from './utils';
import { SidebarSplitItemProps } from '.';
import { StyleObject } from 'styletron-react';
import { ButtonOverrides } from 'baseui/button';
import { Overrides } from 'baseui/overrides';

const ConditionalTooltip = ({ hasTooltip, isCollapsed, customTooltip, tooltipContent, children }) => {
  if (hasTooltip && isCollapsed) {
    return (
      <Tooltip content={customTooltip || tooltipContent} placement="right">
        {children}
      </Tooltip>
    );
  }
  return <>{children}</>;
};

const GeneralWrapper = React.forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>((props, ref) => {
  const { children, ...rest } = props;
  return (
    <div {...rest} ref={ref}>
      {children}
    </div>
  );
});

const PopoverWrapper = ({ triggerType, isPopoverOpen, setIsPopoverOpen, subItems, children }) => {
  const handlePopoverClick = useCallback(() => {
    setIsPopoverOpen((prev) => !prev);
  }, [setIsPopoverOpen]);

  const handleClose = useCallback(() => {
    setIsPopoverOpen(false);
  }, [setIsPopoverOpen]);

  const _subItems = typeof subItems === 'function' ? subItems({ close: handleClose }) : subItems;

  if (triggerType === TRIGGER_TYPE.click) {
    return (
      <Popover
        isOpen={isPopoverOpen}
        inverted
        ignoreBoundary
        autoFocus={true}
        focusLock={true}
        content={<GeneralWrapper onKeyDown={(e) => e.key === 'ArrowLeft' && handleClose()}>{_subItems}</GeneralWrapper>}
        placement="rightTop"
        accessibilityType={'menu'}
        triggerType={TRIGGER_TYPE.click}
        showArrow={false}
        onClick={handlePopoverClick}
        onClickOutside={handleClose}
        onEsc={handleClose}
      >
        {children}
      </Popover>
    );
  } else if (triggerType === TRIGGER_TYPE.hover) {
    return (
      <StatefulPopover
        accessibilityType={'menu'}
        triggerType={TRIGGER_TYPE.hover}
        content={subItems}
        placement={PLACEMENT.rightTop}
        ignoreBoundary
        showArrow={false}
        overrides={{
          Inner: {
            style: () => ({
              backgroundColor: 'var(--epods--color-bg)',
              border: 'var(--epods--border-width) solid var(--epods--color-border-light)',
            }),
          },
        }}
      >
        {children}
      </StatefulPopover>
    );
  }
  return <>{children}</>;
};

export const SidebarSplitItem: ComponentWithAs<any, SidebarSplitItemProps> = ({
  hasTooltip = true,
  customTooltip,
  isCollapsible = true,
  icon,
  buttonStyles,
  subComponentsOverrides,
  isActive,
  icononly,
  isactive,
  children,
  size = 'default',
  hasSubitems = false,
  subItems,
  disabled,
  className,
  onClick,
  triggerType,
  iconSize = 'x-small',
}) => {
  const [css] = useStyletron();
  const { isCollapsed } = React.useContext<any>(SidebarContext);

  const itemRef = React.useRef<any>();
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const customIconSize = typeof iconSize === 'string' ? iconSize : `${iconSize}px`;
  const ACTIVE_BAR_WIDTH = 3;
  const EXPANDED_RIGHT_WIDTH = 35;

  const { buttonWidthOverrides, splitButtonOverrides } = subComponentsOverrides ?? {};

  const isSplitted = useMemo(() => {
    return subItems !== undefined || hasSubitems;
  }, [subItems, hasSubitems]);

  const leftButtonWidth = useMemo(() => {
    if (!isSplitted || !isCollapsed) return `100%`;
    return buttonWidthOverrides?.leftButtonWidth ?? `${SplitItemSizes[size].leftWidth}px`;
  }, [size, isCollapsed, isSplitted, buttonWidthOverrides]);

  const rightButtonWidth = useMemo(() => {
    const rightBarWidth = isActive || isactive === 'true' ? ACTIVE_BAR_WIDTH : 0;
    if (!isCollapsed) return `${EXPANDED_RIGHT_WIDTH - rightBarWidth}px`;
    return buttonWidthOverrides?.rightButtonWidth ?? `${SplitItemSizes[size].rightWidth - rightBarWidth}px`;
  }, [size, isCollapsed, isActive, isactive, buttonWidthOverrides]);

  const singleItemLeftPadding = useMemo(() => {
    if (isSplitted && isCollapsed) return '0px';
    return `${(SplitItemSizes[size].leftWidth - 16) / 2 - 1}px`;
  }, [size, isSplitted, isCollapsed]);

  const handleSplitGroupKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!disabled) {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        onClick?.(e);
      }

      if (e.key === 'ArrowRight' && isSplitted) {
        setIsPopoverOpen(true);
      }
    }
  };

  const buttonWrapperConfig = {
    get tabIndex() {
      if (disabled) {
        return -1;
      }
      return 0;
    },
    get border(): StyleObject {
      if (isActive || isactive === 'true') {
        return {
          borderRightWidth: `${ACTIVE_BAR_WIDTH}px`,
          borderRightStyle: 'solid',
        };
      }

      return {
        borderRightWidth: undefined,
        borderRightStyle: 'none',
      };
    },
  };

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
    <GeneralWrapper
      tabIndex={buttonWrapperConfig.tabIndex}
      data-epo="split-item-group"
      onKeyDown={handleSplitGroupKeyDown}
      className={css({
        display: 'flex',
        alignItems: 'stretch',
        justifyContent: 'flex-start',
        overflow: 'hidden',
        borderBottom: '1px solid var(--epods--color-border-light)',
        className,
        position: 'relative',
        borderRightWidth: buttonWrapperConfig.border.borderRightWidth,
        borderRightColor: 'var(--epods--color-bg-primary)',
        borderRightStyle: buttonWrapperConfig.border.borderRightStyle,
        ':focus': { outline: 'none' },
        ':focus-visible::after': {
          content: '""',
          position: 'absolute',
          inset: '2px',
          borderRadius: 'inherit',
          pointerEvents: 'none',
          boxShadow: '0 0 0 2px var(--epods--color-border-focus)',
          zIndex: 1,
        },
      })}
    >
      <ConditionalTooltip
        tooltipContent={children}
        hasTooltip={hasTooltip}
        isCollapsed={isCollapsed}
        customTooltip={customTooltip}
      >
        <Button
          ref={itemRef}
          tabIndex={-1}
          theme="toggle-phantom"
          isSelected={isActive || isactive === 'true'}
          shape="square"
          disabled={disabled}
          onClick={onClick}
          overrides={{
            BaseButton: {
              style: {
                ...getSize(size),
                textAlign: 'left',
                paddingRight: '0',
                paddingLeft: singleItemLeftPadding,
                justifyContent: isSplitted ? 'center' : 'flex-start',
                width: leftButtonWidth,
                display: 'flex',
                alignItems: 'stretch',
                height: '100%',
                ':focus': focusRingInset,
                ':hover': {
                  backgroundColor: 'var(--epods--color-bg-toggle-hover)',
                },
                ...buttonStyles,
              },
            },
          }}
        >
          {icon && typeof icon == 'string' ? (
            <MIcon
              icon={icon}
              size={customIconSize}
              className={css({
                ...STYLES.ICON,
                height: `${SidebarSizes[size || 'default'].lineHeight || 'var(--epods--line-height-h5)'} !important`,
                lineHeight: SidebarSizes[size || 'default'].lineHeight || 'var(--epods--line-height-h5)',
                ...(isCollapsed ? {} : STYLES.ICON_WITH_TEXT),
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
              })}
            >
              {icon}
            </div>
          ) : null}

          <div
            className={`${isCollapsed && isCollapsible && 'sr-only'} ${css({
              ...STYLES.LABEL,
              flexGrow: '1',
            })}`}
          >
            <div
              className={css({
                ...STYLES.LABEL,
                maxWidth: isSplitted ? '115px' : '145px',
              })}
            >
              {children}
            </div>
          </div>
        </Button>
      </ConditionalTooltip>
      {isSplitted && (
        <div
          className={css({
            width: rightButtonWidth,
            display: 'flex',
            alignItems: 'stretch',
            justifyContent: 'center',
          })}
        >
          <PopoverWrapper
            triggerType={triggerType}
            isPopoverOpen={isPopoverOpen}
            setIsPopoverOpen={setIsPopoverOpen}
            subItems={subItems}
          >
            <Button
              data-epo="epo-sidebar-split-item"
              tabIndex={-1}
              theme="toggle-phantom"
              isSelected={isPopoverOpen}
              shape="square"
              disabled={disabled}
              iconBefore="navigate_next"
              size="mini"
              aria-label="navigate next"
              overrides={mergeOverrides(
                getSidebarSplitItemStyles(size),
                splitButtonOverrides as Overrides<ButtonOverrides>
              )}
            />
          </PopoverWrapper>
        </div>
      )}
    </GeneralWrapper>
  );
};
