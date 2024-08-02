import { StyleObject } from 'src/Themes';
import { SearchFieldProps } from './types';

export const iconVariant = (variant) =>
  variant === 'large'
    ? 'var(--epods--searchfield-button-icon-size-large)'
    : 'var(--epods--searchfield-button-icon-size-medium)';

export const iconColor = (props) => {
  if (props.disabled && props.size === 'large') {
    return 'var(--epods--searchfield-button-icon-color-large-disabled)';
  } else if (props.disabled && props.size !== 'large') {
    return 'var(--epods--searchfield-button-icon-color-medium-disabled)';
  } else if (props.size === 'large') {
    return 'var(--epods--searchfield-button-icon-color-large)';
  } else {
    return 'var(--epods--searchfield-button-icon-color-medium)';
  }
};

export const rootStyles = (props: SearchFieldProps): StyleObject => {
  return {
    ...(props.size === 'large'
      ? {
          height: 'var(--epods--searchfield-root-height-large)',
        }
      : {
          height: 'var(--epods--searchfield-root-height-medium)',
        }),
    display: 'flex',
    borderRadius: 'var(--epods--searchfield-root-border-radius)',
    ':focus-within': {
      outline: 'var(--epods--searchfield-root-focus-outline)',
      outlineOffset: 'var(--epods--searchfield-root-focus-outline-offset)',
      boxShadow: 'var(--epods--searchfield-root-focus-box-shadow)',
    },
  };
};

export const inputRootStyles = (props: SearchFieldProps, overrideArgs: any): StyleObject => {
  const { $isFocused } = overrideArgs;
  return {
    height: '100%',
    borderTopRightRadius: 0,
    borderBottomRightRadius: 0,
    ...inputBorderColorStyles(props, $isFocused),
  };
};

const inputBorderColorStyles = (props: SearchFieldProps, $isFocused: boolean): StyleObject => {
  let borderColor = 'var(--epods--searchfield-input-border-color) !important';
  if (props.disabled) {
    borderColor = 'var(--epods--searchfield-input-border-color-disabled) !important';
  }
  if ($isFocused) {
    return {
      borderTopColor: borderColor,
      borderRightColor: 'transparent !important',
      borderBottomColor: borderColor,
      borderLeftColor: borderColor,
    };
  }
  return {
    borderTopColor: borderColor,
    borderRightColor: borderColor,
    borderBottomColor: borderColor,
    borderLeftColor: borderColor,
  };
};

export const buttonRootStyles = (props: SearchFieldProps, overrideArgs: any): StyleObject => {
  return {
    height: '100%',
    borderBottomLeftRadius: 0,
    borderTopLeftRadius: 0,
    ...(props.size === 'large'
      ? { minWidth: 'var(--epods--searchfield-root-height-large)' }
      : { minWidth: 'var(--epods--searchfield-root-height-medium)' }),
    ...buttonBackgroundColorStyles(props),
  };
};

const buttonBackgroundColorStyles = (props) => {
  if (props.disabled && props.size === 'large') {
    return { backgroundColor: 'var(--epods--searchfield-button-background-color-large-disabled)' };
  } else if (props.disabled && props.size !== 'large') {
    return { backgroundColor: 'var(--epods--searchfield-button-background-color-medium-disabled) !important' };
  } else if (props.size === 'large') {
    return { backgroundColor: 'var(--epods--searchfield-button-background-color-large)' };
  } else {
    return { backgroundColor: 'var(--epods--searchfield-button-background-color-medium)' };
  }
};
