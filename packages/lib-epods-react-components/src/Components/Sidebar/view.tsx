import { useStyletron } from 'baseui';
import React, { useEffect, useMemo } from 'react';
import { StyletronComponent } from 'styletron-react';
import { ArrowDirection, FocusManager } from '../../Lib/FocusManager';
import { borderColor, borderWidth } from '../../Utilities/utils/Theming';
import meta from '../../meta-data.json';
import { MIcon } from '../Icon';
import { STYLES } from './styles';
import { IDummyProps } from './types';
import { SidebarContext, cloneWithProp } from './utils';
import { SidebarItem, StyledSidebarItemAsButton } from './viewSidebarItem';

export const CustomSidebar: React.FC<IDummyProps> = ({
  defaultIsCollapsed = true,
  bottomGroup,
  middleGroup,
  children,
  onIsCollapsedChange,
  widthExpanded = '380px',
  collapseButtonPlacement = 'bottom',
  hideCollapseButton = false,
  asOverlay = false,
  expandAsOverlay = false,
  onlyExpandOnClick = false,
  autoFocusExpandButton = false,
  onChange,
  size = 'default',
  ...rest
}) => {
  const [css] = useStyletron();
  const { className, ...restWithoutClassName } = rest;
  const [isCollapsed, setIsCollapsed] = React.useState(defaultIsCollapsed);
  const [isHoverActive, setIsHoverActive] = React.useState(!defaultIsCollapsed);
  const [isContentPushed, setIsContentPushed] = React.useState(!asOverlay);
  const [isContentPushedAsOverlay, setIsContentPushedAsOverlay] = React.useState(false);
  const collapseButton = React.useRef<any>();

  if (!children && !bottomGroup) {
    throw new Error('Sidebar needs to have either one of `children` or `bottomGroup` passed as prop.');
  }

  const onClickPinButton = (event: any) => {
    /**
     * When hover is not active then content is pushed and the sidebar stays
     */
    const collapseState = isHoverActive ? false : !isCollapsed;
    setIsCollapsed(collapseState);
    setIsHoverActive(false);
    onChange?.({ isCollapsed: collapseState, ...event });
    /**
     * Needed only when content is pushed. e.g. You don't need to push if you don't
     * have overlay active. Content is pushed by default
     */
    if (asOverlay) {
      if (expandAsOverlay === false) {
        setIsContentPushed(!isContentPushed);
      } else {
        setIsCollapsed(!isCollapsed);
        setIsHoverActive(true);
        setIsContentPushedAsOverlay(!isContentPushedAsOverlay);
      }
      onChange?.({ isCollapsed: isContentPushed, ...event });
    }

    /**
     * Triggers the onIsCollapsedChange to listen the state externally
     */
    onIsCollapsedChange?.(isCollapsed);
    setFocusOnPinButton();
  };

  const onMouseEnter = (event: any) => {
    if (!isContentPushed && !onlyExpandOnClick) {
      setIsCollapsed(false);
      setIsHoverActive(true);
      onChange?.({ isCollapsed: false, ...event });
    }
  };

  const onMouseLeave = (event: any) => {
    if (!isContentPushed && !isContentPushedAsOverlay) {
      setIsCollapsed(true);
      setIsHoverActive(false);
      onChange?.({ isCollapsed: true, ...event });
    }
  };

  const setFocusOnPinButton = React.useCallback(() => {
    if (!autoFocusExpandButton || !collapseButton.current) {
      return;
    }

    const buttonElement = collapseButton.current.querySelector('button');

    if (buttonElement) {
      buttonElement.focus();
    }
  }, [autoFocusExpandButton]);

  const isInitialRender = React.useRef(true);

  useEffect(() => {
    if (isInitialRender.current || !autoFocusExpandButton) {
      // If it's the initial render, skip the effect
      isInitialRender.current = false;
      return;
    }

    setFocusOnPinButton();
  }, [isCollapsed]);

  useEffect(() => {
    setIsHoverActive(asOverlay);
    setIsContentPushed(!asOverlay);
  }, [asOverlay]);

  /**
   * To create space for Pin button
   */
  const sidebarContainerHeight = {
    height: asOverlay ? 'var(--epods--sidebar-overlay-' + size + '-saveheight)' : '100%',
  };
  const parentClassName = isContentPushed
    ? css(sidebarContainerHeight)
    : css({
        position: 'relative',
        width: 'var(--epods--sidebar-overlay-' + size + '-collapsed-width)',
        ...sidebarContainerHeight,
      });

  const OverlayButton: StyletronComponent<any, any> = StyledSidebarItemAsButton;

  const contentShadow = asOverlay && !isCollapsed ? 'var(--epods--box-shadow-fifth-right)' : 'none';

  const overShadow = () => {
    return isContentPushed ? 'none' : contentShadow;
  };

  const cssVersion = `epo-sidebar-${meta.version}`;

  const renderChildrenWithProps = (children: any, props: any) =>
    React.Children.map(children, (child) => {
      if (React.isValidElement(child)) {
        return cloneWithProp(child, { ...props });
      }
      return child;
    });

  const iconNavigation = isCollapsed || isHoverActive ? 'expand_area' : 'collapsed_area';
  const navigationLabel = isCollapsed ? 'Expand' : 'Collapse';
  const iconType = isContentPushed || isContentPushedAsOverlay ? 'collapsed_area' : 'expand_area';

  const whitelistSelector = [
    '[data-epo="split-item-group"]:not([tabindex="-1"])',
    '[data-epo="epo-sidebar-item"]',
    '[data-epo="epo-sidebar-collapse"]',
    `[data-epo="epo-button-${meta.version}"]:not([data-epo="split-item-group"]:not([tabindex="-1"]) [data-epo="epo-button-${meta.version}"])`,
  ].join(', ');

  const sidebarContextValue = useMemo(
    () => ({
      isCollapsed,
    }),
    [isCollapsed]
  );

  return (
    <SidebarContext.Provider value={sidebarContextValue}>
      <FocusManager direction={ArrowDirection.UpDown} whitelistSelector={whitelistSelector}>
        <div data-epo={cssVersion} className={parentClassName}>
          <div
            className={
              css({
                ...STYLES.CONTAINER,
                width: isCollapsed ? 'auto' : widthExpanded,
                position: 'relative',
                overflow: 'visible',
                ...borderColor('var(--epods--color-border-light)'),
                borderStyle: 'solid',
                ...borderWidth('var(--epods--border-width)'),
                boxShadow: overShadow(),
              }) + ` ${className || ''}	`
            }
            {...restWithoutClassName}
          >
            {!asOverlay && !hideCollapseButton && collapseButtonPlacement === 'top' && (
              <div ref={collapseButton} className={css(STYLES.COLLAPSE_BUTTON_CONTAINER)}>
                <SidebarItem
                  asOverlay={asOverlay}
                  as="button"
                  icon={iconNavigation}
                  onClick={onClickPinButton}
                  aria-pressed={isCollapsed}
                  aria-label="collapse"
                  data-epo="epo-sidebar-collapse"
                  size={size}
                  className={className}
                >
                  {navigationLabel}
                </SidebarItem>
              </div>
            )}
            <div className={css(STYLES.SCROLLABLE_CONTAINER)}>{renderChildrenWithProps(children, { size })}</div>
            <div className={css(STYLES.MIDDLE_GROUP)}>{renderChildrenWithProps(middleGroup, { size })}</div>
            <div className={css(STYLES.LAST_GROUP)}>
              {renderChildrenWithProps(bottomGroup, { size })}
              {!asOverlay && !hideCollapseButton && collapseButtonPlacement === 'bottom' && (
                <div ref={collapseButton} className={css(STYLES.COLLAPSE_BUTTON_CONTAINER)}>
                  <SidebarItem
                    asOverlay={asOverlay}
                    as="button"
                    icon={iconNavigation}
                    onClick={onClickPinButton}
                    aria-pressed={isCollapsed}
                    aria-label="collapse"
                    data-epo="epo-sidebar-collapse"
                    size={size}
                    className={className}
                  >
                    {navigationLabel}
                  </SidebarItem>
                </div>
              )}
            </div>
          </div>
        </div>
        {asOverlay ? (
          <div ref={collapseButton} className={css(STYLES.COLLAPSE_BUTTON_CONTAINER)}>
            <OverlayButton
              className={
                'border border-light border-top-0 ' +
                css({
                  justifyContent: isContentPushed ? 'flex-end' : 'center',
                  height: 'var(--epods--sidebar-overlay-' + size + '-button)',
                }) +
                ` ${className || ''}	`
              }
              onClick={onClickPinButton}
              onMouseEnter={onMouseEnter}
              onMouseLeave={onMouseLeave}
              data-epo="epo-sidebar-40x"
            >
              <MIcon
                icon={iconType}
                color="var(--epods--color-text-primary)"
                size={size === 'mini' ? 'x-small' : 'small'}
              />
            </OverlayButton>
          </div>
        ) : (
          <span></span>
        )}
      </FocusManager>
    </SidebarContext.Provider>
  );
};
export { SidebarContext } from './utils';
