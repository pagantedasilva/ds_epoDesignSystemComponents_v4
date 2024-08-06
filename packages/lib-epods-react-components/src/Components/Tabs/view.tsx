import React, { useEffect, useState, useRef } from 'react';
import { Tabs, Tab } from 'baseui/tabs-motion';
import { mergeOverrides, useStyletron } from 'baseui';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { iconContainerButton, IconContainerF, tabWrapperStyles } from './styles';
import { MIcon } from '../Icon';
import { customTabOverrides, overrides as customOverrides } from './overrides';
import * as meta from '../../meta-data.json';

type EpoType = IDummyProps & withPermissionsProps;

export const View = React.forwardRef((props: EpoType, ref: any) => {
  const colorIconDefault = 'var(--epods--color-text-tab)';
  const colorIconActive = 'var(--epods--color-text-primary-action)';
  const [activeKey, setActiveKey] = useState<React.Key>(0);
  const [colorIconLeft, setColorIconLeft] = useState<string>(colorIconDefault);
  const [colorIconRight, setColorIconRight] = useState<string>(colorIconDefault);
  const [showArrows, setShowArrows] = useState<{ left: boolean; right: boolean }>({ left: false, right: false });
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
    setActiveKey(initTab);
  }, [initTab]);

  useEffect(() => {
    const handleResize = () => {
      const tabList = tabsRef.current?.querySelector('#epo-tabs-tablist') as HTMLDivElement;
      if (tabList) {
        const { scrollWidth, clientWidth } = tabList;
        setShowArrows({ left: scrollWidth > clientWidth, right: scrollWidth > clientWidth });
      }
    };
    handleResize();
    window.removeEventListener('resize', handleResize);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [props.children]);

  useEffect(() => {
    setShowArrows({ left: +activeKey > 0, right: +activeKey < getMax() });
  }, [activeKey]);

  const getMax = () => {
    return props.items ? props.items.length - 1 : React.Children.count(props.children) - 1;
  };

  const renderAsItems = () => {
    return (
      props.items &&
      props.items.map((item: any, index: number) => (
        <Tab
          key={index}
          title={item.title}
          disabled={item.disabled}
          overrides={customTabOverrides(item, size, props.headerColor)}
          artwork={item.icon ? item.icon : null}
        >
          {item.content}
        </Tab>
      ))
    );
  };

  const handleTabChange = ({ activeKey }: { activeKey: React.Key }) => {
    setActiveKey(activeKey);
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
