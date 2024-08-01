import React from 'react';
import { focusRing } from '../../../Themes/base/focusRing';
import { getBaseCustomProps, getFormCustomProps } from '../../../Utilities/types/SharedProps';
import {
  InputEpoCustoms,
  InputBaseFontStyle,
  InputBaseStyle,
  IconBeforeInputStyles,
  InputDisabledStyle,
  ForceRemoveBorders,
  IconAfterInputStyles,
  InputSpacing,
  InputColorStyle,
} from '../styles';
import { CloseIconComponent } from '../../../Utilities/utils/Theming';
import * as meta from '../../../meta-data.json';
import { InputProps as BaseUIInputProps } from 'baseui/input';

export const BaseComponentStyling = (props: BaseUIInputProps = {}) => {
  const { clearOnEscape, autoComplete, autoFocus, onFocus, inputRef, error, positive, type, clearable, ...rest } =
    props;
  const warning = false;

  return {
    Root: {
      style: ({ $theme, $isFocused, $error, $positive }: any) => {
        return {
          ...InputBaseFontStyle($theme, props),
          ...InputBaseStyle(props, $isFocused),
          ...InputEpoCustoms($isFocused, $error, $positive, warning, props),
        };
      },
      props: {
        ...getBaseCustomProps(props),
        'data-epo': `epo-input-${meta.version}`,
        part: `epo-input-${meta.version}`,
      },
    },
    InputContainer: {
      style: () => {
        return {
          ...ForceRemoveBorders,
          backgroundColor: 'transparent',
        };
      },
    },
    Input: {
      style: ({ $theme }: any) => {
        return {
          ...InputBaseFontStyle($theme, props),
          ...InputSpacing(props),
          ...InputDisabledStyle(props),
          ...InputColorStyle(props),
          backgroundColor: 'transparent',
          color: 'var(--epods--color-text-primary)',
        };
      },
      props: {
        ...getFormCustomProps(props),
        ...rest,
        autoComplete: 'off',
        tabIndex: 0,
        name: props.name,
      },
    },
    ClearIcon: {
      component: ({
        $isFocused,
        $isFocusVisible,
        $disabled,
        $size,
        $error,
        $positive,
        $required,
        $adjoined,
        ...args
      }: any) => <CloseIconComponent tooltipContent="Clear" {...args} />,
    },
    MaskToggleButton: {
      style: () => {
        return {
          ':focus': focusRing,
        };
      },
    },
    ClearIconContainer: {
      style: () => {
        return {
          paddingRight: '12px',
        };
      },
    },
    EndEnhancer: {
      style: ({ $theme }: any) => {
        return {
          ...IconAfterInputStyles(),
          backgroundColor: 'transparent',
        };
      },
    },
    StartEnhancer: {
      style: ({ $theme }: any) => {
        return {
          ...IconBeforeInputStyles(),
          backgroundColor: 'transparent',
        };
      },
    },
  };
};
