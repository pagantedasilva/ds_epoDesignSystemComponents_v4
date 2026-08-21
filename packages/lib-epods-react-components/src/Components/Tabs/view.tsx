import { mergeOverrides, useStyletron } from 'baseui';
import { Tab, Tabs } from 'baseui/tabs-motion';
import { debounce } from 'lodash';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import meta from '../../meta-data.json';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { MIcon } from '../Icon';
import { overrides as customOverrides, customTabOverrides } from './overrides';
import { iconContainerButton, IconContainerF, tabWrapperStyles } from './styles';
import { IDummyProps } from './types';

type EpoType = IDummyProps & withPermissionsProps;

export const View = React.forwardRef((props: EpoType, ref: any) => {
  const colorIconDefault = 'var(--epods--color-text-tab)';
  const colorIconActive = 'var(--epods--color-text-primary-action)';
  const [activeKey, setActiveKey] = useState<number>(props.initTab || 0);
  const [colorIconLeft, setColorIconLeft] = useState<string>(colorIconDefault);
  const [colorIconRight, setColorIconRight] = useState<string>(colorIconDefault);

  const { arrowsOverrides, tabsWrapperProps } = props?.__internal || {};

  const getMax = () => {
    return props.items ? props.items.length - 1 : React.Children.count(props.children) - 1;
  };

  const [showArrows, setShowArrows] = useState<{ left: boolean; right: boolean }>({
    left: +activeKey > 0,
    right: +activeKey < getMax(),
  });

  const tabsRef = useRef<HTMLDivElement>(null);

  const {
    orientation = 'horizontal',
    fill = 'default',
    initTab = 0,
    reverse,
    activateOnFocus = false,
    overrides,
    size = 'default',
    arrows,
    onChange,
    onTabChange,
    tabsAlignment = 'center',
    ...rest
  } = props;

  const IconRight = IconContainerF({ reverse: reverse }, 'right');
  const IconLeft = IconContainerF({ reverse: reverse }, 'left');
  const [css] = useStyletron();

  useEffect(() => {
    setActiveKey(initTab);
  }, [initTab]);

  const scrollToActiveTab = () => {
    const tabList = tabsRef.current?.querySelector('#epo-tabs-tablist');
    const activeTab = tabList?.children[activeKey] as HTMLElement;

    if (tabList && activeTab) {
      const { offsetLeft, offsetWidth } = activeTab;
      const { clientWidth, scrollLeft } = tabList;

      if (offsetLeft < scrollLeft) {
        // Scroll left to show the active tab
        tabList.scrollTo({ left: offsetLeft, behavior: 'smooth' });
      } else if (offsetLeft + offsetWidth > scrollLeft + clientWidth) {
        // Scroll right to show the active tab
        tabList.scrollTo({ left: offsetLeft - clientWidth + offsetWidth, behavior: 'smooth' });
      }
    }
  };

  const handleResize = useCallback(
    debounce(() => {
      const tabList = tabsRef.current?.querySelector('#epo-tabs-tablist');

      if (tabList) {
        const { scrollWidth, clientWidth, scrollLeft } = tabList;
        const children = tabList.children;

        // Determine if the first tab is visible
        const firstTab = tabList.firstElementChild as HTMLElement;
        const isFirstTabVisible = firstTab && firstTab.offsetLeft >= scrollLeft;

        // Determine if the last tab is visible
        const lastTab = children[children.length - 2] as HTMLElement;
        const isLastTabVisible = lastTab && lastTab.offsetLeft + lastTab.clientWidth <= scrollLeft + clientWidth;

        // Update state to show or hide navigation arrows
        setShowArrows({
          // Show left arrow if first tab is not visible and content overflows
          left: +activeKey > 0 && !isFirstTabVisible && scrollWidth > clientWidth,
          // Show right arrow if last tab is not visible and content overflows
          right: +activeKey < getMax() && !isLastTabVisible && scrollWidth > clientWidth,
        });

        // Ensure the active tab is visible
        scrollToActiveTab();
      }
    }, 100),
    [tabsRef, activeKey, props.children]
  );

  useEffect(() => {
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [props.children, activeKey, handleResize]);

  const renderAsItems = () => {
    return props.items?.map((item: any, index: number) => (
      <Tab
        key={index}
        title={item.title}
        disabled={item.disabled}
        overrides={
          item.overrides
            ? mergeOverrides(customTabOverrides(item, size, props.headerColor, tabsAlignment), item.overrides)
            : customTabOverrides(item, size, props.headerColor, tabsAlignment)
        }
        artwork={item.icon ? item.icon : null}
      >
        {item.content}
      </Tab>
    ));
  };

  const handleTabChange = ({ activeKey }) => {
    setActiveKey(activeKey);
    if (onTabChange) {
      onTabChange({ activeKey });
    }
  };

  const handleScrollRight = () => setActiveKey((prevKey) => Math.min(+prevKey + 1, getMax()));
  const handleScrollLeft = () => setActiveKey((prevKey) => Math.max(+prevKey - 1, 0));
  const rightArrowStyle: React.CSSProperties = iconContainerButton('left') as React.CSSProperties;
  const leftArrowStyle: React.CSSProperties = iconContainerButton('right') as React.CSSProperties;

  const scrollArrows = useMemo(
    () => ({
      get right() /* NOSONAR */ {
        const rightArrowProps = {
          'aria-label': 'Scroll right',
          tabIndex: 0,
          onMouseEnter: () => setColorIconRight(colorIconActive),
          onMouseLeave: () => setColorIconRight(colorIconDefault),
          style: rightArrowStyle,
          onClick: handleScrollRight,
          activeKey,
        };

        if (orientation === 'vertical') {
          return null;
        }

        if (arrowsOverrides?.right) {
          return typeof arrowsOverrides.right === 'function'
            ? arrowsOverrides.right(rightArrowProps)
            : arrowsOverrides.right;
        }

        if (arrows && showArrows.right) {
          return (
            <IconRight>
              <button {...rightArrowProps}>
                <MIcon size={'var(--epods--tab-icon-medium)'} color={colorIconRight} icon="navigate_next" />
              </button>
            </IconRight>
          );
        }

        return null;
      },
      get left() /* NOSONAR */ {
        const leftArrowProps = {
          'aria-label': 'Scroll left',
          tabIndex: 0,
          onMouseEnter: () => setColorIconLeft(colorIconActive),
          onMouseLeave: () => setColorIconLeft(colorIconDefault),
          style: leftArrowStyle,
          onClick: handleScrollLeft,
          activeKey,
        };

        if (orientation === 'vertical') {
          return null;
        }

        if (arrowsOverrides?.left) {
          return typeof arrowsOverrides.left === 'function'
            ? arrowsOverrides.left(leftArrowProps)
            : arrowsOverrides.left;
        }

        if (arrows && showArrows.left) {
          return (
            <IconLeft>
              <button {...leftArrowProps}>
                <MIcon size="var(--epods--tab-icon-medium)" color={colorIconLeft} icon="navigate_before" />
              </button>
            </IconLeft>
          );
        }
        return null;
      },
    }),
    [arrowsOverrides]
  );

  const tabStyle: React.CSSProperties & { '--epods--tab-font-size': string } = {
    '--epods--tab-font-size': 'var(--epods--tabs-' + size + '-font-size)',
  };

  return (
    <div
      {...{
        'data-epo': `epo-tabs-${meta.version}`,
        part: `epo-tabs-${meta.version}`,
      }}
      style={tabStyle}
      className={`${css(tabWrapperStyles(props))} ${props.className}`}
      ref={ref}
      {...tabsWrapperProps}
    >
      {scrollArrows.left}
      <div ref={tabsRef}>
        <Tabs
          activeKey={activeKey}
          onChange={handleTabChange}
          orientation={orientation}
          //@ts-ignore
          fill={fill}
          activateOnFocus={activateOnFocus}
          {...rest}
          overrides={
            overrides
              ? mergeOverrides(customOverrides({ ...props, tabsAlignment }, orientation, showArrows), overrides)
              : customOverrides({ ...props, tabsAlignment }, orientation, showArrows)
          }
        >
          {props.items ? renderAsItems() : props.children}
        </Tabs>
      </div>
      {scrollArrows.right}
    </div>
  );
});
