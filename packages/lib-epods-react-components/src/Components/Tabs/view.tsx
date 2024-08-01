import React, { useEffect, CSSProperties } from 'react';
import { Tabs, Tab, Fill } from 'baseui/tabs-motion';
import { mergeOverrides, useStyletron } from 'baseui';
import { IDummyProps } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { iconContainerButton, IconContainerF, tabWrapperStyles } from './styles';
import { MIcon } from '../Icon';
import { customTabOverrides, overrides as customOverrides } from './overrides';
import meta from '../../meta-data.json';
import { StyleObject } from 'src/Themes';
type EpoType = IDummyProps & withPermissionsProps;

export const View = React.forwardRef((props: EpoType, ref: any) => {
  const colorIconDefault = 'var(--epods--color-text-tab)';
  const colorIconActive = 'var(--epods--color-text-primary-action)';
  const [activeKey, setActiveKey] = React.useState<React.Key>(0);
  const [colorIconLeft, setColorIconLeft] = React.useState<string>(colorIconDefault);
  const [colorIconRight, setColorIconRight] = React.useState<string>(colorIconDefault);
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

  const getMax = () => {
    let max = 0;
    if (props.items) {
      max = props.items.length - 1;
    } else {
      max = React.Children.count(props.children);
    }
    return max;
  };

  const renderAsItems = () => {
    return (
      props.items &&
      props.items.map((item: any, index: number) => {
        return (
          <Tab
            key={index}
            title={item.title}
            disabled={item.disabled}
            overrides={customTabOverrides(item, size, props.headerColor)}
            artwork={item.icon ?? null}
          >
            {item.content}
          </Tab>
        );
      })
    );
  };

  const handleOnChange = ({ activeKey }: { activeKey: React.Key }) => {
    if (onTabChange) {
      onTabChange({ activeKey });
    } else {
      setActiveKey(activeKey);
    }
  };

  const renderArrows = orientation === 'horizontal' && props.arrows;

  return (
    <div
      {...{
        'data-epo': `epo-tabs-${meta.version}`,
        part: `epo-tabs-${meta.version}`,
      }}
      style={
        {
          '--epods--tab-font-size': 'var(--epods--tabs-' + size + '-font-size)',
        } as CSSProperties
      }
      className={`${css(tabWrapperStyles(props))} ${props.className}`}
      ref={ref}
    >
      {renderArrows && (
        <IconLeft>
          <button
            aria-label={'Scroll left'}
            tabIndex={0}
            onMouseEnter={() => setColorIconLeft(colorIconActive)}
            onMouseLeave={() => setColorIconLeft(colorIconDefault)}
            className={css(iconContainerButton as StyleObject)}
            onClick={() => {
              setActiveKey(-activeKey === 0 ? 0 : (activeKey as number) - 1);
            }}
          >
            <MIcon size="var(--epods--icon-medium)" color={colorIconLeft} icon="navigate_before" />
          </button>
        </IconLeft>
      )}
      <Tabs
        activeKey={activeKey}
        onChange={handleOnChange}
        orientation={orientation}
        fill={fill as Fill}
        activateOnFocus={activateOnFocus}
        {...rest}
        overrides={
          overrides
            ? mergeOverrides(customOverrides(props, orientation), overrides)
            : customOverrides(props, orientation)
        }
      >
        {props.items ? renderAsItems() : props.children}
      </Tabs>
      {renderArrows && (
        <IconRight>
          <button
            aria-label={'Scroll right'}
            tabIndex={0}
            onMouseEnter={() => setColorIconRight(colorIconActive)}
            onMouseLeave={() => setColorIconRight(colorIconDefault)}
            style={iconContainerButton as CSSProperties}
            onClick={() => {
              setActiveKey(activeKey === getMax() - 1 ? getMax() - 1 : (activeKey as number) + 1);
            }}
          >
            <MIcon size={'var(--epods--icon-medium)'} color={colorIconRight} icon="navigate_next" />
          </button>
        </IconRight>
      )}
    </div>
  );
});
