import { useStyletron } from 'baseui';
import { PLACEMENT, TRIGGER_TYPE } from 'baseui/popover';
import React, { useEffect, useMemo, useState, useContext, useRef } from 'react';
import { SidebarItemProps } from '.';
import { focusRingInset } from '../../Themes/base/focusRing';
import { ComponentWithAs } from '../../Utilities/types/As';
import { Button } from '../Button';
import { MIcon } from '../Icon';
import { Popover, StatefulPopover } from '../Popover';
import { Tooltip } from '../Tooltip';
import { STYLES, SidebarSizes, SplitItemSizes, getSize, ACTIVE_BAR_WIDTH, EXPANDED_RIGHT_WIDTH } from './styles';
import { SidebarContext } from './utils';

const ConditionalTooltip = (props) => {
  const { children, hasTooltip, isCollapsed, tooltipContent } = props
  if (hasTooltip && isCollapsed) {
    return (
      <Tooltip content={tooltipContent} placement="right">
        {children}
      </Tooltip>
    );
  } else return <>{children}</>;
};

const PopoverWrapper = ({ children, triggerType, isPopoverOpen, setIsPopoverOpen, subItems }) => {
  if (triggerType === TRIGGER_TYPE.click) {
    return (
      <Popover
        isOpen={isPopoverOpen}
        inverted
        ignoreBoundary
        autoFocus={true}
        focusLock={true}
        content={subItems}
        placement="rightTop"
        accessibilityType={'menu'}
        triggerType={TRIGGER_TYPE.click}
        showArrow={false}
        onClick={(e) => {
          setIsPopoverOpen((prev) => !prev);
        }}
        onClickOutside={(e) => {
          setIsPopoverOpen(false);
        }}
        onEsc={() => {
          setIsPopoverOpen(false);
        }}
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
        autoFocus={false}
        returnFocus={true}
        showArrow={false}
        overrides={{
          Inner: {
            style: () => ({
              backgroundColor: 'var(--epods--color-bg)', // Override Inner background color
              border: 'var(--epods--border-width) solid var(--epods--color-border-light)',
            }),
          },
        }}
      >
        {children}
      </StatefulPopover>
    );
  } else {
    return <>{children}</>;
  }
};

const ButtonContent = ({ icon, size, isCollapsed, children, css }) => (
  <>
    {icon && typeof icon == 'string' ? (
      <MIcon
        icon={icon}
        size={'x-small'}
        className={css({
          ...STYLES.ICON,
          height:
            `${SidebarSizes[size || 'default'].lineHeight} !important` ||
            'var(--epods--line-height-h5)',
          lineHeight: SidebarSizes[size || 'default'].lineHeight || 'var(--epods--line-height-h5)',
          ...(isCollapsed ? {} : STYLES.ICON_WITH_TEXT),
        })}
      />
    ) : null}

    {icon && typeof icon !== 'string' ? (
      <div
        className={css({
          ...STYLES.ICON,
          height:
            `${SidebarSizes[size || 'default'].lineHeight} !important` ||
            'var(--epods--line-height-h5)',
          lineHeight: SidebarSizes[size || 'default'].lineHeight || 'var(--epods--line-height-h5)',
          ...(isCollapsed ? {} : STYLES.ICON_WITH_TEXT),
        })}
      >
        {icon}
      </div>
    ) : null}

    <div
      // a11y-todo: ...if isCollapsed then add class "sr-only")
      className={`${isCollapsed && 'sr-only'} ${css({
        ...STYLES.LABEL,
        flexGrow: '1',
      })}`}
    >
      <div
        className={css({
          ...STYLES.LABEL,
          maxWidth: '100%',
        })}
      >
        {children}
      </div>
    </div>
  </>
);

const Item = ({
  isCollapsed,
  isCollapsible,
  subItems,
  singleItemLeftPadding,
  leftButtonWidth,
  rightButtonWidth,
  isSplitted,
  size,
  icon,
  isactive,
  className,
  disabled,
  onClick,
  triggerType,
  isPopoverOpen,
  setIsPopoverOpen,
  children,
  css,
  itemRef,
  ACTIVE_BAR_WIDTH
}) => {

  const getBackgroundColor = () => {
    if (disabled) {
      return 'var(--epods--color-bg-toggle-disabled) !important'
    } else if (isactive) {
      return 'var(--epods--color-bg-toggle-active)'
    } else {
      return 'var(--epods--color-bg-tertiary)'
    }
  }

  return (
    <div
      className={css({
        display: 'flex',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--epods--color-border-light)',
        ...className,
        /* Right blue border */
        borderRightWidth: isactive === 'true' ? `${ACTIVE_BAR_WIDTH}px` : undefined,
        borderRightColor: 'var(--epods--color-bg-primary)',
        borderRightStyle: isactive === 'true' ? 'solid' : 'none',
      })}
    >
      {/*Left button */}
      <ConditionalTooltip
        hasTooltip
        isCollapsed={isCollapsed}
        tooltipContent={children}
      >
        <Button
          ref={itemRef}
          theme={disabled ? 'primary' : 'toggle-phantom'} // TODO: Simplify when bug with button is fixed
          isSelected={isactive === 'true'}
          shape="square"
          disabled={disabled}
          onClick={onClick}
          aria-label={children}
          overrides={{
            BaseButton: {
              style: {
                ...getSize(size),
                textAlign: 'left',
                paddingRight: '0',
                paddingLeft: singleItemLeftPadding,
                justifyContent: !isSplitted ? 'flex-start' : 'center',
                width: leftButtonWidth,
                display: 'flex',
                alignItems: 'stretch',
                height: '100%',
                ':focus': focusRingInset,
                ':hover': {
                  color: disabled ? 'var(--epods--color-text-button-tertiary-disabled)' : undefined,
                  backgroundColor: 'var(--epods--color-bg-toggle-hover)',
                },
                color: disabled ? 'var(--epods--color-text-button-tertiary-disabled) !important' : undefined, // TODO: Simplify when bug with button is fixed
                backgroundColor: getBackgroundColor(), // TODO: Simplify when bug with button is fixed
              },
            },
          }}
        >
          <ButtonContent icon={icon} size={size} isCollapsed={isCollapsed} css={css}>
            {children}
          </ButtonContent>
        </Button>
      </ConditionalTooltip>
      {/*Right button */}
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
              data-epo="epo-sidebar-item"
              aria-label={`Open submenu options`}
              theme="toggle-phantom"
              isSelected={isPopoverOpen}
              shape="square"
              disabled={disabled}
              iconBefore="navigate_next"
              size={'mini'}
              overrides={{
                BaseButton: {
                  style: {
                    ...getSize(size),
                    paddingLeft: '0',
                    paddingRight: '0',
                    width: '100%',
                    minWidth: 'unset',
                    height: '100%',
                    ':focus': focusRingInset,
                    ':hover': {
                      color: disabled ? 'var(--epods--color-text-button-tertiary-disabled)' : undefined,
                      backgroundColor: 'var(--epods--color-bg-toggle-hover)',
                    },
                    color: disabled ? 'var(--epods--color-text-button-tertiary-disabled) !important' : undefined, // TODO: Simplify when bug with button is fixed
                    backgroundColor: getBackgroundColor(), // TODO: Simplify when bug with button is fixed
                  },
                },
              }}
            >
              {''}
            </Button>
          </PopoverWrapper>
        </div>
      )}
    </div>
  )
};

export const SidebarSplitItem: ComponentWithAs<any, SidebarItemProps> = ({
  as = 'a',
  hasTooltip = true,
  customTooltip,
  isCollapsible = true,
  icon,
  isactive,
  children,
  size = 'default',
  hasSubitems = false,
  subItems,
  disabled,
  className,
  onClick,
  triggerType,
  ...rest
}) => {
  const [css] = useStyletron();
  const { isCollapsed } = useContext(SidebarContext);

  const itemRef = useRef<any>();
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  useEffect(() => {
    // @ts-ignore
    if (isactive == 'true') {
      itemRef.current?.focus();
    }
  }, [isactive]);

  const isSplitted = useMemo(() => {
    return subItems !== undefined || hasSubitems;
  }, [subItems, hasSubitems]);

  const leftButtonWidth = useMemo(() => {
    if (isCollapsed || !isSplitted) {
      return "100%"
    } else {
      if (isactive) {
        return `calc(100% - ${EXPANDED_RIGHT_WIDTH - ACTIVE_BAR_WIDTH}px)`;
      } else {
        return `calc(100% - ${EXPANDED_RIGHT_WIDTH}px)`;
      }
    }
  }, [size, isCollapsed, isSplitted]);

  /**
   * Controls the width of the right button depending of the use case
   */
  const rightButtonWidth = useMemo(() => {
    const rightBarWidth = isactive === 'true' ? ACTIVE_BAR_WIDTH : 0;
    if (!isCollapsed) return `${EXPANDED_RIGHT_WIDTH - rightBarWidth}px`;
    return `${SplitItemSizes[size].rightWidth - rightBarWidth}px`;
  }, [size, isCollapsed, isactive]);

  /**
   * Controls the left padding of the split items with no isSplitted to align the horizontal position
   */
  const singleItemLeftPadding = useMemo(() => {
    if (isSplitted && isCollapsed) return '0px';
    return `${(SplitItemSizes[size].leftWidth - 16) / 2 - 1}px`;
  }, [size, isSplitted, isCollapsed]);

  return (
    <Item
      isCollapsed={isCollapsed}
      isCollapsible={isCollapsible}
      subItems={subItems}
      singleItemLeftPadding={singleItemLeftPadding}
      leftButtonWidth={leftButtonWidth}
      rightButtonWidth={rightButtonWidth}
      isSplitted={isSplitted}
      size={size}
      icon={icon}
      isactive={isactive}
      className={className}
      disabled={disabled}
      onClick={onClick}
      triggerType={triggerType}
      isPopoverOpen={isPopoverOpen}
      setIsPopoverOpen={setIsPopoverOpen}
      children={children}
      css={css}
      itemRef={itemRef}
      ACTIVE_BAR_WIDTH={ACTIVE_BAR_WIDTH}
    />
  );
};
