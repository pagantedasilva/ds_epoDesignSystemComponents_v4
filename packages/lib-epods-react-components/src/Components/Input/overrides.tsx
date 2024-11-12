import React from 'react';
import { StyleObject } from '../../Themes';
import { focusRingInset } from '../../Themes/base/focusRing';
import { getBaseCustomProps, getFormCustomProps } from '../../Utilities/types/SharedProps';
import { CloseIconComponent } from '../../Utilities/utils/Theming';
import meta from '../../meta-data.json';
import { Button } from '../Button';
import { MIcon } from '../Icon';
import { Tooltip } from '../Tooltip';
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
} from './styles';
import { IDummyProps } from './types';

export const overrides = (props: IDummyProps, dataProps: any, dataAria: any, noDataAriaProps: any) => {
  const {
    clearOnEscape,
    autoComplete,
    autoFocus,
    onFocus,
    onBlur,
    inputRef,
    className,
    warning,
    error,
    positive,
    iconBefore,
    type,
    clearable,
    endEnhancer,
    startEnhancer,
    disableClearTooltip,
    onClearClick,
    clearTooltipPlacement,
    ...rest
  } = noDataAriaProps;

  delete rest['root-props'];
  delete rest['input-props'];
  // We don't need to pass disableFocusRing prop to the input component props
  delete rest['disableFocusRing'];
  delete dataProps['disableFocusRing'];
  delete dataAria['disableFocusRing'];

  return {
    Root: {
      style: ({ $isFocused, $error, $positive }: any) => {
        return {
          ...InputBaseFontStyle(rest),
          ...InputBaseStyle(props, $isFocused),
          // Note: for some reason warning is not passed in this function
          // (maybe it comes from form control)
          ...InputEpoCustoms($isFocused, $error, $positive, warning || false, props),
        } as StyleObject;
      },
      props: {
        ...getBaseCustomProps(props),
        ...dataProps,
        className: props.className,
        'data-epo': `epo-input-${meta.version}`,
        part: `epo-input-${meta.version}`,
        key: props.key,
      },
    },
    InputContainer: {
      style: () => {
        return {
          ...ForceRemoveBorders,
          backgroundColor: 'transparent',
          color: 'inherit',
        };
      },
    },
    Input: {
      style: ({ $isFocused }) =>
        !$isFocused && props.phantom && !!props.asTitle
          ? {
              ...InputBaseFontStyle(rest),
              ...InputSpacing(props),
              ...InputDisabledStyle(props),
              ...InputColorStyle(props),
              backgroundColor: 'transparent',
              height: `var(--epods--input-${rest.size}-height)`,
              border: '0',
              fontSize: `var(--epods--font-size-${props.asTitle})`,
              lineHeight: `var(--epods--line-height-${props.asTitle})`,
              marginBottom: '0px',
              marginTop: '0px',
              paddingLeft: '0px',
              color: 'var(--epods--color-text-ds-dark)',
              fontFamily: 'var(--epods--font-secondary-semibold)',
            }
          : {
              ...InputBaseFontStyle(rest),
              ...InputSpacing(props),
              ...InputDisabledStyle(props),
              ...InputColorStyle(props),
              color: 'inherit',
              backgroundColor: 'transparent',
              height: `var(--epods--input-${rest.size}-height)`,
            },

      props: {
        ...getFormCustomProps(props),
        ...dataAria,
        ...rest,
        autoComplete: 'off',
        tabIndex: props.tabIndex || 0,
        name: props.name,
        readOnly: props.readOnly ? 'readonly' : false,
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
        <CloseIconComponent
          disableClearTooltip={disableClearTooltip}
          tooltipContent="Clear"
          placement={clearTooltipPlacement || 'auto'}
          {...args}
          onClick={(e) => {
            args.onClick(e);
            onClearClick && onClearClick(e);
          }}
        />
      ),
    },
    MaskToggleButton: {
      component: (args: any) => {
        return (
          <Tooltip content="Show password">
            <span>
              <Button {...args} theme="tertiary-phantom" aria-label="Show password" focusInset />
            </span>
          </Tooltip>
        );
      },
      style: () => {
        return {
          ':focus': focusRingInset,
        };
      },
    },
    MaskToggleShowIcon: {
      component: (props: any) => (
        <MIcon icon="visibility" size="small" color="var(--epods--color-text-primary)" {...props} />
      ),
    },
    MaskToggleHideIcon: {
      component: (props: any) => (
        <MIcon icon="visibility_off" size="small" color="var(--epods--color-text-primary)" {...props} />
      ),
    },
    ClearIconContainer: {
      style: () => {
        return {
          paddingLeft: '0',
          paddingRight: props.iconAfter ? '0' : 'var(--epods--space-inset-s)', // Trick to hide the original icon
        };
      },
      props: { 'data-epo': 'close-button-container' },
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
