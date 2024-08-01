import React from 'react';
import { focusRing } from '../../Themes/base/focusRing';
import {
  ForceRemoveBorders,
  IconAfterInputStyles,
  IconBeforeInputStyles,
  InputBaseFontStyle,
  InputBaseStyle,
  InputColorStyle,
  InputDisabledStyle,
  InputEpoCustoms,
  InputSpacing,
} from '../Input/styles';
import { IDummyProps } from '../Input/types';

import type { InputOverrides } from 'baseui/input';
import meta from '../../meta-data.json';
import { CloseIconComponent } from '../../Utilities/utils/Theming';

export const overridesInput = (props: IDummyProps, noDataAriaProps): InputOverrides => {
  const { clearOnEscape, autoComplete, autoFocus, inputRef, className, ...rest } = noDataAriaProps;
  delete rest['root-props'];
  delete rest['input-props'];

  return {
    Root: {
      style: ({ $theme, $isFocused, $error, $positive }) => {
        return {
          ...InputBaseFontStyle($theme, props),
          ...InputBaseStyle($theme, props, $isFocused),
          ...InputEpoCustoms($theme, $isFocused, $error, $positive, !!props.warning, props),
          backgroundColor: props.readOnly ? 'var(--epods--color-bg-input-readonly)' : 'transparent',
        };
      },
      props: {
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
      style: ({ $theme }) => {
        return {
          ...InputBaseFontStyle($theme, props),
          ...InputSpacing($theme, props),
          ...InputDisabledStyle(props),
          ...InputColorStyle($theme, props),
          backgroundColor: 'transparent',
          color: 'var(--epods--color-text-primary)',
          height: `var(--epods--input-${props.size}-height)`,
          cursor: 'normal',
          paddingLeft: '12px',
        };
      },
      props: {
        readOnly: props.readOnly,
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
      }) => <CloseIconComponent disableClearTooltip={props.disableClearTooltip} tooltipContent="Clear" {...args} />,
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
          paddingLeft: '0',
          paddingRight: props.iconAfter ? '0' : 'var(--epods--space-inset-s)', // Trick to hide the original icon
        };
      },
    },
    EndEnhancer: {
      style: () => {
        return {
          ...IconAfterInputStyles(),
          backgroundColor: 'transparent',
        };
      },
    },
    StartEnhancer: {
      style: () => {
        return {
          ...IconBeforeInputStyles(),
          backgroundColor: 'transparent',
        };
      },
    },
  };
};
