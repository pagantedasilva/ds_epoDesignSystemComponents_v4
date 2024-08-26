import React from 'react';
import { focusRing } from '../../Themes/base/focusRing';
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
} from '../Input/styles';
import { IDummyProps } from '../Input/types';

import * as meta from '../../meta-data.json';
import { CloseIconComponent } from '../../Utilities/utils/Theming';

export const overridesInput = (props: IDummyProps, dataProps: any, dataAria: any, noDataAriaProps: any) => {
  const { clearOnEscape, autoComplete, autoFocus, inputRef, className, ...rest } = noDataAriaProps;
  delete rest['root-props'];
  delete rest['input-props'];

  return {
    Root: {
      style: ({ $theme, $isFocused, $error, $positive }: any) => {
        return {
          ...InputBaseFontStyle($theme, props),
          ...InputBaseStyle(props, $isFocused),
          ...InputEpoCustoms($isFocused, $error, $positive, false, props),
        };
      },
      props: {
        'data-epo': `epo-input-${meta.version}`,
        part: `epo-input-${meta.version}`,
      },
    },
    InputContainer: {
      style: ({ $theme }: any) => {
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
          height: `var(--epods--input-${props.size}-height)`,
        };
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
      }: any) => (
        <CloseIconComponent disableClearTooltip={props.disableClearTooltip} tooltipContent="Clear" {...args} />
      ),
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
