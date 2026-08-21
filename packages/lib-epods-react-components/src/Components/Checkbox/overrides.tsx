import React from 'react';
import meta from '../../meta-data.json';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { MIcon } from '../Icon';
import {
  CheckboxCheckmark,
  CheckboxCustomIcon,
  CheckboxIcon,
  CheckboxInput,
  CheckboxLabel,
  CheckboxRoot,
} from './styles';
import { StyleObject } from '../../Themes';
import { CheckboxOverrides } from 'baseui/checkbox/types';

export const overrides = (props, css: (style: StyleObject) => string): CheckboxOverrides => {
  const HTMLAttrs = getHTMLAttributes(props);
  const { disabled, error } = HTMLAttrs.rest;
  const { warning } = props;

  let icon;
  switch (true) {
    case props.checked:
      icon = 'check';
      break;
    case props.isIndeterminate:
      icon = 'remove';
      break;
    default:
      icon = undefined;
      break;
  }

  const { checkboxSize = 'default' } = props;
  return {
    Root: {
      style: ({ $isFocused }) => {
        return CheckboxRoot(props, $isFocused);
      },
      props: {
        ...getBaseCustomProps(props),
        ...HTMLAttrs.dataProps,
        'data-epo': `epo-checkbox-${meta.version}`,
        part: `epo-checkbox-${meta.version}`,
        key: props.key,
      },
    },
    Label: {
      props: {
        className: props.labelClassName,
      },
      // style: ({ $disabled }) => {
      //   return CheckboxLabel($disabled, props);
      // },
      component: ({
        $isFocused,
        $isFocusVisible,
        $isActive,
        $disabled,
        $checked,
        $isHovered,
        $isIndeterminate,
        $checkmarkType,
        $labelPlacement,
        $required,
        $error,
        ...restLabelProps
      }) => {
        return (
          <div className={css({ width: '100%' })}>
            <div {...restLabelProps} className={css(CheckboxLabel($disabled, props) as any)} />
          </div>
        );
      },
    },
    Checkmark: {
      component: props.checkmarkIcon
        ? ({ $isFocused, $disabled, $checked }) => {
            return (
              <CheckboxCustomIcon
                isFocused={$isFocused.toString()}
                disabled={$disabled}
                className={'material-icons'}
                checkmarkIconActive={props.checkmarkIconActive}
                checked={$checked}
              >
                {props.checkmarkIcon}
              </CheckboxCustomIcon>
            );
          }
        : undefined,
      style: ({ $isFocused, $isHovered, $disabled, $checked, $isIndeterminate }) => {
        return CheckboxCheckmark($isFocused, $isHovered, $disabled, $checked, $isIndeterminate, props, checkboxSize);
      },
      props: {
        children: (
          <MIcon
            icon={icon}
            color="var(--epods--color-text-inverted)"
            size="small"
            style={CheckboxIcon(disabled, error, warning)}
          />
        ),
      },
    },
    Input: {
      style: ({ $disabled }) => {
        return CheckboxInput($disabled, checkboxSize);
      },
      props: {
        ...getFormCustomProps(props),
        ...HTMLAttrs.ariaProps,
        ['aria-checked']: props.checked,
        tabIndex: props.tabIndex || 0,
        name: props.name,
        onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            e.currentTarget.click();
          }
          props.onKeyDown?.(e);
        },
      },
    },
  };
};
