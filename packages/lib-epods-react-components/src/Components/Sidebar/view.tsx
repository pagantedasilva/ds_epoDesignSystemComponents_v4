import { useStyletron } from 'baseui';
import React, { useEffect, useMemo } from 'react';
import { StyletronComponent } from 'styletron-react';
import { ArrowDirection, FocusManager } from '../../Lib/FocusManager';
import { borderColor, borderWidth } from '../../Utilities/utils/Theming';
import * as meta from '../../meta-data.json';
import { MIcon } from '../Icon';
import { STYLES } from './styles';
import { IDummyProps } from './types';
import { SidebarContext, cloneWithProp, useDidUpdateEffect } from './utils';
import { SidebarItem, StyledSidebarItemAsButton } from './viewSidebarItem';

const CollapseButton = ({ isCollapsed, onClick, iconNavigation, navigationLabel, css, collapseButtonRef, size }) => (
  <div ref={collapseButtonRef} className={css(STYLES.COLLAPSE_BUTTON_CONTAINER)}>
    <SidebarItem
      as="button"
      icon={iconNavigation}
      icononly={isCollapsed?.toString()}
      onClick={onClick}
      aria-pressed={isCollapsed}
      aria-label="collapse"
      data-epo="epo-sidebar-collapse"
      size={size}
    >
      {navigationLabel}
    </SidebarItem>
  </div>
);

const SidebarContent = ({ children, middleGroup, bottomGroup, size, css, asOverlay, hideCollapseButton, collapseButtonPlacement, collapseButtonRef, isCollapsed, setIsCollapsed, isContentPushed, onClickPinButton, iconNavigation, navigationLabel, renderChildrenWithProps }) => (
  <>
    <div className={css(STYLES.SCROLLABLE_CONTAINER)}>
      {renderChildrenWithProps(children, { size })}
    </div>
    <div className={css(STYLES.MIDDLE_GROUP)}>{renderChildrenWithProps(middleGroup, { size })}</div>
    <div className={css(STYLES.LAST_GROUP)}>
      {renderChildrenWithProps(bottomGroup, { size })}
      {!asOverlay && !hideCollapseButton && collapseButtonPlacement === 'bottom' && (
        <CollapseButton
          isCollapsed={isCollapsed}
          onClick={onClickPinButton}
          iconNavigation={iconNavigation}
          navigationLabel={navigationLabel}
          css={css}
          collapseButtonRef={collapseButtonRef}
          size={size}
        />
      )}
    </div>
  </>
);

const CustomOverlayButton = ({ iconType, onClick, onMouseEnter, onMouseLeave, isContentPushed, size, css }) => (
  <StyledSidebarItemAsButton
    className={
      'border border-light border-top-0 ' +
      css({
        justifyContent: isContentPushed ? 'flex-end' : 'center',
        height: 'var(--epods--sidebar-overlay-' + size + '-button)',
      })
    }
    onClick={onClick}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    data-epo="epo-sidebar-30x"
  >
    <MIcon
      icon={iconType}
      color="var(--epods--color-text-primary)"
      size={size === 'mini' ? 'x-small' : 'small'}
    />
  </StyledSidebarItemAsButton>
);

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
    const collapseState = isHoverActive ? false : !isCollapsed;
    setIsCollapsed(collapseState);
    setIsHoverActive(false);
    onChange && onChange({ isCollapsed: collapseState, ...event });

    if (asOverlay) {
      if (expandAsOverlay === false) {
        setIsContentPushed(!isContentPushed);
      } else {
        setIsCollapsed(!isCollapsed);
        setIsHoverActive(true);
        setIsContentPushedAsOverlay(!isContentPushedAsOverlay);
      }
      onChange && onChange({ isCollapsed: isContentPushed, ...event });
    }
  };

  const onMouseEnter = (event: any) => {
    if (!isContentPushed && !onlyExpandOnClick) {
      setIsCollapsed(false);
      setIsHoverActive(true);
      onChange && onChange({ isCollapsed: false, ...event });
    }
  };

  const onMouseLeave = (event: any) => {
    if (!isContentPushed && !isContentPushedAsOverlay) {
      setIsCollapsed(true);
      setIsHoverActive(false);
      onChange && onChange({ isCollapsed: true, ...event });
    }
  };

  useDidUpdateEffect(() => {
    if (collapseButton.current) {
      // @ts-ignore
      //Array.from(collapseButton.current.childNodes)[0]?.focus();
    }
    onIsCollapsedChange && onIsCollapsedChange(isCollapsed);
  }, [isCollapsed]);

  useEffect(() => {
    setIsHoverActive(asOverlay);
    setIsContentPushed(!asOverlay);
  }, [asOverlay]);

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

  const contextValue = useMemo(
    () => ({
      isCollapsed,
    }),
    [isCollapsed]
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <FocusManager
        direction={ArrowDirection.UpDown}
        whitelistSelector={"[data-epo='epo-sidebar-item'], [data-epo='epo-button-" + meta.version + "']"}
      >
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
              }) + ` ${className || ''} `
            }
            {...restWithoutClassName}
          >
            {!asOverlay && !hideCollapseButton && collapseButtonPlacement === 'top' && (
              <CollapseButton
                isCollapsed={isCollapsed}
                onClick={() => {
                  setIsCollapsed(!isCollapsed);
                  setIsHoverActive(false);
                }}
                iconNavigation={iconNavigation}
                navigationLabel={navigationLabel}
                css={css}
                collapseButtonRef={collapseButton}
                size={size}
              />
            )}
            <SidebarContent
              children={children}
              middleGroup={middleGroup}
              bottomGroup={bottomGroup}
              size={size}
              css={css}
              asOverlay={asOverlay}
              hideCollapseButton={hideCollapseButton}
              collapseButtonPlacement={collapseButtonPlacement}
              collapseButtonRef={collapseButton}
              isCollapsed={isCollapsed}
              setIsCollapsed={setIsCollapsed}
              isContentPushed={isContentPushed}
              onClickPinButton={onClickPinButton}
              iconNavigation={iconNavigation}
              navigationLabel={navigationLabel}
              renderChildrenWithProps={renderChildrenWithProps}
            />
          </div>
        </div>
        {asOverlay ? (
          <CustomOverlayButton
            iconType={iconType}
            onClick={onClickPinButton}
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            isContentPushed={isContentPushed}
            size={size}
            css={css}
          />
        ) : (
          <span></span>
        )}
      </FocusManager>
    </SidebarContext.Provider>
  );
};

export { SidebarContext };
