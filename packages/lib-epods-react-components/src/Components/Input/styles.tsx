import { focusRingNoGap } from '../../Themes/base/focusRing';
import { borderColor, borderRadius, borderStyle, borderWidth } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';

export const InputBaseStyle = (props: IDummyProps, _isFocused: boolean) => {
  return {
    ...borderWidth('var(--epods--border-width-input)'),
    ...borderColor(props.phantom ? 'transparent' : 'var(--epods--color-border)'),
    ...borderRadius('var(--epods--border-radius)'),
    ...borderStyle('solid'),
    ':hover': {
      ...borderColor('var(--epods--color-border)'),
    },
    height: 'var(--epods--input-' + (props.size ?? 'default') + '-height)',
    alignItems: 'center',
    backgroundColor: 'var(--epods--color-bg-input)',
    paddinLeft: 'var(--epods--padding-left-input)',
    paddingRight: 0,
  };
};

export const InputBaseFontStyle = (props: IDummyProps) => {
  const lineHeightBySize: Record<string, string> = {
    mini: 'var(--epods--line-height-c6)',
    compact: 'var(--epods--line-height-c5)',
  };

  const getLineHeight = (size?: string) => (size && lineHeightBySize[size]) || 'var(--epods--line-height-p)';

  return {
    maxWidth: '100%',
    minWidth: '0',
    lineHeight: getLineHeight(props.size),
    fontFamily: 'var(--epods--font-base)',
    fontWeight: '100',
    fontSize: props.size
      ? `var(--epods--input-${props.size}-font-size) !important`
      : 'var(--epods--input-default-font-size) !important',
    color: 'var(--epods--color-input-text)',
  };
};

export const InputSpacing = (props: IDummyProps) => {
  return {
    paddingTop: 'var(--epods--padding-topBottom-input)',
    paddingBottom: 'var(--epods--padding-topBottom-input)',
    paddingRight: 'var(--epods--space-inset-s)',
    paddingLeft: props.iconBefore ? '0' : 'var(--epods--padding-left-input)',
  };
};

const InputContainerFocused = ($isFocused: boolean, size: string = 'default') => {
  return {
    ...($isFocused ? focusRingNoGap : {}),
    ...borderColor('transparent !important'),
  };
};

const InputContainerError = ($error: boolean) => {
  return {
    ...borderColor($error ? 'var(--epods--color-signal-error-border)' : 'var(--epods--color-border)'),
    backgroundColor: $error ? 'var(--epods--color-signal-error-bg)' : 'var(--epods--color-bg-input)',
  };
};

const InputContainerWarning = ($warning: boolean) => {
  return {
    ...borderColor($warning ? 'var(--epods--color-signal-warning-border)' : 'var(--epods--color-border)'),
    backgroundColor: $warning ? 'var(--epods--color-signal-warning-bg)' : 'var(--epods--color-bg-input)',
  };
};

const InputContainerPositive = ($positive: boolean) => {
  return {
    ...borderColor($positive ? 'var(--epods--color-signal-success-border)' : 'var(--epods--color-border)'),
    backgroundColor: $positive ? 'var(--epods--color-signal-success-bg)' : 'var(--epods--color-bg-input)',
  };
};

const InputReadonlyStyles = (phantom: boolean) => {
  return {
    backgroundColor: 'var(--epods--color-bg-input-readonly)',
    ...borderColor(phantom ? 'transparent' : 'var(--epods--color-border)'),
    ':hover': {
      backgroundColor: 'var(--epods--color-bg-input-readonly)',
      ...borderColor('var(--epods--color-border)'),
    },
  };
};

const InputDisabledStyles = () => {
  return {
    ...borderColor('var(--epods--color-border-light)'),
    ...borderWidth('var(--epods--border-width-input)'),
    backgroundColor: 'var(--epods--color-bg-input)',
    color: 'var(--epods--color-text-disabled)',
    ':hover': {
      backgroundColor: 'var(--epods--color-bg-input)',
    },
  };
};

export const InputEpoCustoms = (
  $isFocused: boolean,
  $error: boolean,
  $positive: boolean,
  $warning: boolean,
  props: IDummyProps
) => {
  const { disableFocusRing = false, size } = props;

  const focusCtrl = !disableFocusRing && $isFocused ? InputContainerFocused($isFocused, size) : {};
  const errorCtrl = $error ? InputContainerError($error) : {};
  const positiveCtrl = $positive ? InputContainerPositive($positive) : {};
  const warningCtrl = $warning ? InputContainerWarning($warning) : {};
  // const readonlyCtrl = props.readOnly && !props.disabled ? InputReadonlyStyles(!!props.phantom) : {};
  const readonlyCtrl = props.readOnly && !props.disabled ? InputDisabledStyles() : {}; // Done to make readOnly and disable look the same
  const disabledCtrl = props.disabled && !props.readOnly ? InputDisabledStyles() : {};
  const readOnlyColorType =
    props.readOnly && props.disabled ? { backgroundColor: 'var(--epods--color-bg-input-readonly)' } : {};

  return {
    ...focusCtrl,
    ...errorCtrl,
    ...positiveCtrl,
    ...warningCtrl,
    ...readonlyCtrl,
    ...disabledCtrl,
    ...readOnlyColorType,
  };
};

export const ForceRemoveBorders = {
  maxWidth: '100%',
  boxShadow: 'none !important',
  ...borderWidth('0 !important'),
};

export const InputDisabledStyle = (props: IDummyProps) => {
  if (props.disabled) {
    return {
      cursor: 'hand',
    };
  }
};

export const InputColorStyle = (props: IDummyProps) => {
  if (props.type === 'color') {
    return {
      height: 'var(--epods--padding-color-height-input)',
      paddingBottom: '0',
      paddingTop: '0',
    };
  }
};

export const IconBeforeInputStyles = () => {
  return {
    paddingLeft: '0',
    paddingRight: 'var(--epods--space-inset-xs2)',
    alignItems: 'center',
    display: 'flex',
  };
};

export const IconAfterInputStyles = (positive?: boolean) => {
  const basicStyle = {
    paddingLeft: 'var(--epods--space-inset-xs) !important',
    paddingRight: 'var(--epods--space-inset-s)',
    alignItems: 'center',
    display: 'flex',
  };
  if (positive) {
    return {
      ...basicStyle,
      paddingLeft: 'var(--epods--input-positive-icon-after-left-padding)',
      marginLeft: 'var(--epods--input-positive-icon-after-left-margin)',
    };
  }

  return basicStyle;
};
