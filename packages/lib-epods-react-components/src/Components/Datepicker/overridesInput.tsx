import type { InputOverrides } from 'baseui/input';
import React from 'react';
import meta from '../../meta-data.json';
import { focusRing } from '../../Themes/base/focusRing';
import { CloseIconComponent } from '../../Utilities/utils/Theming';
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
import { ISharedOwnProps } from './types';

export const overridesInput = (props: IDummyProps & ISharedOwnProps, noDataAriaProps): InputOverrides => {
  const { clearOnEscape, autoComplete, autoFocus, className, ...rest } = noDataAriaProps;
  const { inputRef, clickableIcon: isClickableIcon } = props;
  delete rest['root-props'];
  delete rest['input-props'];
  return {
    Root: {
      style: ({ $isFocused, $error, $positive }) => {
        return {
          ...InputBaseFontStyle(props),
          ...InputBaseStyle(props, $isFocused),
          ...InputEpoCustoms($isFocused, $error, $positive, !!props.warning, props),
          backgroundColor: props.readOnly ? 'var(--epods--color-bg-input-readonly)' : 'transparent',
          cursor: isClickableIcon ? 'pointer' : 'default',
        };
      },
      props: {
        'data-epo': `epo-input-${meta.version}`,
        part: `epo-input-${meta.version}`,
        ...(isClickableIcon && {
          onClick: () => {
            inputRef?.current?.focus();
          },
        }),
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
      style: () => {
        return {
          ...InputBaseFontStyle(props),
          ...InputSpacing(props),
          ...InputDisabledStyle(props),
          ...InputColorStyle(props),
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
