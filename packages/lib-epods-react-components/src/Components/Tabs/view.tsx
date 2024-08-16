import { mergeOverrides, useStyletron } from 'baseui';
import { Tab, Tabs } from 'baseui/tabs-motion';
import { debounce } from 'lodash';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as meta from '../../meta-data.json';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { MIcon } from '../Icon';
import { overrides as customOverrides, customTabOverrides } from './overrides';
import { iconContainerButton, IconContainerF, tabWrapperStyles } from './styles';
import { IDummyProps } from './types';

type EpoType = IDummyProps & withPermissionsProps;

export const View = React.forwardRef((props: EpoType, ref: any) => {
  const colorIconDefault = 'var(--epods--color-text-tab)';
  const colorIconActive = 'var(--epods--color-text-primary-action)';
  const [activeKey, setActiveKey] = useState<React.Key>(props.initTab || 0);
  const [colorIconLeft, setColorIconLeft] = useState<string>(colorIconDefault);
  const [colorIconRight, setColorIconRight] = useState<string>(colorIconDefault);

  const getMax = () => {
    return props.items ? props.items.length - 1 : React.Children.count(props.children) - 1;
  };

  const [showArrows, setShowArrows] = useState<{ left: boolean; right: boolean }>({
    left: +activeKey > 0,
    right: +activeKey < getMax(),
  });

  console.log('AQUÍ INICIO', activeKey, getMax());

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
    ...rest
  } = props;

  const IconRight = IconContainerF({ reverse: reverse }, 'right');
  const IconLeft = IconContainerF({ reverse: reverse }, 'left');
  const [css] = useStyletron();

  useEffect(() => {
    console.log('AQUÍ', initTab);
    setActiveKey(initTab);
  }, [initTab]);

  const scrollToActiveTab = () => {
    const tabList = tabsRef.current?.querySelector('#epo-tabs-tablist') as HTMLDivElement;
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
      const tabList = tabsRef.current?.querySelector('#epo-tabs-tablist') as HTMLDivElement;
      console.log('aquí ENTRAMOS');

      if (tabList) {
        const { scrollWidth, clientWidth, scrollLeft } = tabList;
        const children = tabList.children;

        // Determine if the first tab is visible
        const firstTab = tabList.firstElementChild as HTMLElement;
        const isFirstTabVisible = firstTab && firstTab.offsetLeft >= scrollLeft;

        // Determine if the last tab is visible
        const lastTab = children[children.length - 2] as HTMLElement;
        const isLastTabVisible = lastTab && lastTab.offsetLeft + lastTab.clientWidth <= scrollLeft + clientWidth;

        console.log('aquí', activeKey, !isLastTabVisible, scrollWidth, clientWidth);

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
    console.log('RENDER AS ITEM');
    return (
      props.items &&
      props.items.map((item: any, index: number) => (
        <Tab
          key={index}
          title={item.title}
          disabled={item.disabled}
          overrides={
            item.overrides
              ? mergeOverrides(customTabOverrides(item, size, props.headerColor), item.overrides as any)
              : customTabOverrides(item, size, props.headerColor)
          }
          artwork={item.icon ? item.icon : null}
        >
          {item.content}
        </Tab>
      ))
    );
  };

  const handleTabChange = ({ activeKey }: { activeKey: React.Key }) => {
    setActiveKey(activeKey);
    console.log('AQUÍ', activeKey);
    if (onTabChange) {
      onTabChange({ activeKey });
    }
  };

  return (
    <div
      {...{
        'data-epo': `epo-tabs-${meta.version}`,
        part: `epo-tabs-${meta.version}`,
      }}
      style={
        {
          '--epods--tab-font-size': 'var(--epods--tabs-' + size + '-font-size)',
        } as React.CSSProperties
      }
      className={`${css(tabWrapperStyles(props))} ${props.className}`}
      ref={ref}
    >
      {orientation === 'vertical'
        ? null
        : arrows &&
          showArrows.left && (
            <IconLeft>
              <button
                aria-label={'Scroll left'}
                tabIndex={0}
                onMouseEnter={() => setColorIconLeft(colorIconActive)}
                onMouseLeave={() => setColorIconLeft(colorIconDefault)}
                style={iconContainerButton('right') as React.CSSProperties}
                onClick={() => {
                  console.log('AQUÍ, flecha');
                  setActiveKey((prevKey) => Math.max(+prevKey - 1, 0));
                }}
              >
                <MIcon size="var(--epods--tab-icon-medium)" color={colorIconLeft} icon="navigate_before" />
              </button>
            </IconLeft>
          )}
      <div ref={tabsRef}>
        <Tabs
          activeKey={activeKey}
          onChange={handleTabChange}
          orientation={orientation}
          fill={fill}
          activateOnFocus={activateOnFocus}
          {...rest}
          overrides={
            overrides
              ? mergeOverrides(customOverrides(props, orientation, showArrows), overrides as any)
              : customOverrides(props, orientation, showArrows)
          }
        >
          {props.items ? renderAsItems() : props.children}
        </Tabs>
      </div>
      {orientation === 'vertical'
        ? null
        : arrows &&
          showArrows.right && (
            <IconRight>
              <button
                aria-label={'Scroll right'}
                tabIndex={0}
                onMouseEnter={() => setColorIconRight(colorIconActive)}
                onMouseLeave={() => setColorIconRight(colorIconDefault)}
                style={iconContainerButton('left') as React.CSSProperties}
                onClick={() => {
                  console.log('AQUÍ, flecha');
                  setActiveKey((prevKey) => Math.min(+prevKey + 1, getMax()));
                }}
              >
                <MIcon size={'var(--epods--tab-icon-medium)'} color={colorIconRight} icon="navigate_next" />
              </button>
            </IconRight>
          )}
    </div>
  );
});
