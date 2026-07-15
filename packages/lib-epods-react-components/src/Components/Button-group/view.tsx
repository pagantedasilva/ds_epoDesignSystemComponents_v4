import React from 'react';
import { ButtonGroup } from 'baseui/button-group';
import { IDummyProps } from './types';
import { overrides as customOverrides } from './overrides';
import { useStyletron } from '../../Themes';
import { firstButtonStyles, buttonBaseStyles } from './styles';
import { mergeOverrides } from 'baseui';
import meta from '../../meta-data.json';
import { ButtonProps } from '../Button';

export const ToolbarButton = (props: any) => {
  const {
    item,
    childrenProps,
    disableKeyboardSupport = false,
    dataKey,
    hideLabel,
    overrides: parentChildOverrides = {},
    ...rest
  } = props;

  const focusNextElement = (e: any, _dataKey: any) => {
    if (['Space', 'Enter'].includes(e.code)) return;

    const findButtonGroup: any = (target: any, loop: number) => {
      const limitParents = 3;
      if (loop <= limitParents) {
        if (target.parentElement.getAttribute('data-epo') == `epo-buttonGroup-${meta.version}`) {
          return target.parentElement;
        } else {
          return findButtonGroup(target.parentElement, loop + 1);
        }
      }
      return null;
    };

    let _buttonGroupTarget = findButtonGroup(e.target, 0);

    if (_buttonGroupTarget) {
      let newPosition = 0;
      let focusableElements: string;
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          newPosition = (+_dataKey + 1) % _buttonGroupTarget.childNodes.length;
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          newPosition = +_dataKey === 0 ? _buttonGroupTarget.childNodes.length - 1 : +_dataKey - 1;
          break;
        case 'Tab':
          newPosition = e.shiftKey ? 0 : _buttonGroupTarget.childNodes.length - 1;
          break;
      }

      focusableElements = '[data-key="' + newPosition + '"]';
      _buttonGroupTarget.querySelector(focusableElements).focus();
    }
  };

  const mergedOverrides = mergeOverrides(parentChildOverrides, item.props.overrides || {});

  const itemOnClick = item?.props?.onClick || rest?.onClick;

  // TODO: Make sure that "item" has all the props (see Warnings in Storybook Playground)
  // e.g. React does not recognize the `hideLabel` prop on a DOM element.
  const propsElement = disableKeyboardSupport
    ? {
        ...childrenProps,
        ...item?.props,
        'data-key': dataKey,
        hideLabel: hideLabel,
        ...rest,
        disabled: item?.props?.disabled,
        onClick: itemOnClick,
        overrides: mergedOverrides,
      }
    : {
        ...childrenProps,
        ...item?.props,
        'data-key': dataKey,
        hideLabel: hideLabel,
        onKeyDownCapture: (e) => focusNextElement(e, dataKey),
        ...rest,
        disabled: item?.props?.disabled,
        onClick: itemOnClick,
        overrides: mergedOverrides,
      };

  return React.cloneElement(item, propsElement);
};

const getButtonShape = (
  item,
  index: number,
  props: IDummyProps,
  orientation: string
): ButtonProps['buttonGroupShape'] => {
  const { shape: itemShape } = item.props;
  const { shape: propsShape, children } = props;

  let shape = itemShape || propsShape || 'square';

  if (!propsShape || propsShape === 'default') {
    const isVertical = orientation === 'vertical';
    if (index === 0) {
      shape = itemShape || propsShape || (isVertical ? 'first-vertical' : 'first');
    }
    if (index === React.Children.toArray(children).length - 1) {
      shape = itemShape || propsShape || (isVertical ? 'last-vertical' : 'last');
    }
  }

  return shape;
};

const getButtonClassName = (props: IDummyProps, index: number, orientation: string) => {
  if ((!props.shape || props.shape === 'default') && index === 0) {
    return firstButtonStyles();
  }
  return buttonBaseStyles(props.theme, orientation);
};

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const { children, overrides, disableKeyboardSupport, orientation = 'horizontal', hideLabel, ...rest } = props;
  const [css] = useStyletron();
  return (
    <ButtonGroup
      {...rest}
      ref={ref}
      overrides={overrides ? mergeOverrides(customOverrides(props), overrides) : customOverrides(props)}
    >
      {
        React.Children.map(children, (item, index) => {
          if (!item) return;

          const buttonCount = React.Children.toArray(children).length;

          const shape = buttonCount < 2 ? 'default' : getButtonShape(item, index, props, orientation);
          const buttonClassName = getButtonClassName(props, index, orientation);
          return (
            <ToolbarButton
              hideLabel={hideLabel}
              item={item}
              key={`${shape}-${index}`}
              dataKey={index}
              childrenProps={(children as React.ReactElement)?.props}
              theme={props.theme}
              size={props.size}
              tabIndex="0"
              buttonGroupShape={shape}
              role={props.mode == 'radio' ? 'radio' : 'button'}
              className={`${(item as React.ReactElement)?.props?.className} ${css({
                ...buttonClassName,
              })}`}
              disableKeyboardSupport={disableKeyboardSupport}
            />
          );
        }) as React.ReactNode[]
      }
    </ButtonGroup>
  );
});
