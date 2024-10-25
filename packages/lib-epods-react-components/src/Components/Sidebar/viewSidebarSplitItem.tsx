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
  const { isCollapsed } = React.useContext<any>(SidebarContext);

  const itemRef = React.useRef<any>();
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const ACTIVE_BAR_WIDTH = 3;
  const EXPANDED_RIGHT_WIDTH = 35;

  useEffect(() => {
    // @ts-ignore
    if (isactive == 'true') {
      itemRef.current?.focus();
    }
  }, [isactive]);

  const isSplitted = useMemo(() => {
    return subItems !== undefined || hasSubitems;
  }, [subItems, hasSubitems]);

  /**
   * Wraps the left button with a tooltip when isColapsed
   * @returns its children wrapped with a tooltip
   */
  const ConditionalTooltip = ({ children: tChildren }) => {
    if (hasTooltip && isCollapsed) {
      return (
        <Tooltip content={customTooltip ? customTooltip : children} placement="right">
          {tChildren}
        </Tooltip>
      );
    } else return <> {tChildren}</>;
  };

  /**
   * Controls the width of the left button depending of the use case
   */
  const leftButtonWidth = useMemo(() => {
    if (!isSplitted || !isCollapsed) return `100%`;
    return `${SplitItemSizes[size].leftWidth}px`;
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

  const PopoverWrapper = (props) => {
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
            setIsPopoverOpen((prev) => {
              return !prev;
            });
          }}
          onClickOutside={(e) => {
            setIsPopoverOpen(false);
          }}
          onEsc={() => {
            setIsPopoverOpen(false);
          }}
        >
          {props.children}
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
          // TODO: Make content accesible
          // focusLock={true}
          // returnFocus={true}
          // showArrow={false}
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
          {props.children}
        </StatefulPopover>
      );
    } else {
      return <>{props.children}</>;
    }
  };

  const Item: React.FC = (props) => (
    <div
      className={css({
        display: 'flex',
        alignItems: 'stretch',
        justifyContent: 'flex-start',
        overflow: 'hidden',
        borderBottom: '1px solid var(--epods--color-border-light)',
        className,
        position: 'relative',
        /* Right blue border */
        borderRightWidth: isactive === 'true' ? `${ACTIVE_BAR_WIDTH}px` : undefined,
        borderRightColor: 'var(--epods--color-bg-primary)',
        borderRightStyle: isactive === 'true' ? 'solid' : 'none',
      })}
    >
      {/*Left button */}

      <ConditionalTooltip>
        <Button
          ref={itemRef}
          theme="toggle-phantom"
          isSelected={isactive == 'true' ? true : false}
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
                justifyContent: !isSplitted ? 'flex-start' : 'center',
                width: leftButtonWidth,
                display: 'flex',
                alignItems: 'stretch',
                height: '100%',
                ':focus': focusRingInset,
                ':hover': {
                  backgroundColor: 'var(--epods--color-bg-toggle-hover)',
                },
              },
            },
          }}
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
            })}`}
          >
            <div
              className={css({
                ...STYLES.LABEL,
                // todo: refactor this and its parent into a single container
                // todo: do not hardcode widths
                //maxWidth: !subItems ? '100%' : 'calc(100% - 35px)',
                maxWidth: isSplitted ? '115px' : '145px',
              })}
            >
              {children}
            </div>
          </div>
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
          <PopoverWrapper>
            <Button
              data-epo="epo-sidebar-item"
              theme="toggle-phantom"
              isSelected={isPopoverOpen}
              shape="square"
              disabled={disabled}
              iconBefore="navigate_next"
              size={'mini'}
              aria-label="navigate next"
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
                      backgroundColor: 'var(--epods--color-bg-toggle-hover)',
                    },
                  },
                },
              }}
            />
          </PopoverWrapper>
        </div>
      )}
    </div>
  );

  return <Item />;
};
