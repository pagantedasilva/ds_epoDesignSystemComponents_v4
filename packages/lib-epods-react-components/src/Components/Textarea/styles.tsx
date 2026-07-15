import { focusRingNoGap } from '../../Themes/base/focusRing';
import { borderColor, borderWidth, marginSize, paddingSize } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';

export const TextareaBaseStyle = (props: IDummyProps, _isFocused: boolean) => {
  return {
    ...borderWidth('var(--epods--textarea-border-width)'),
    ...borderColor(props.phantom ? 'transparent' : 'var(--epods--textarea-border-color)'),
    ...marginSize('0', '0', '0', '0'),
    width: '100%',
    /**
     * Baseui v10.3.0 added the Root on the textarea and
     * borderStyle and borderRadius where not there - see DES-1228
     */
    borderStyle: 'solid',
    borderRadius: 'var(--epods--border-radius)',
    ':hover': {
      ...borderColor('var(--epods--textarea-border-color-hover)'),
    },
    overflow: 'hidden',
  };
};

export const TextareaBaseFontStyle = (props: IDummyProps) => {
  return {
    fontSize: props.size
      ? `var(--epods--textarea-${props.size}-font-size)`
      : 'var(--epods--textarea-default-font-size)',
    lineHeight: props.size
      ? `var(--epods--textarea-${props.size}-line-height-size)`
      : 'var(--epods--textarea-default-line-height-size)',
    fontWeight: 100,
    fontFamily: 'var(--epods--textarea-font-family)',
    color: 'var(--epods--textarea-text-color)',
  };
};

export const TextareaEpoCustoms = (
  {
    $isFocused,
    $error,
    $positive,
    warning,
  }: { $isFocused: boolean; $error: boolean; $positive: boolean; warning?: boolean },
  props: IDummyProps
) => {
  const focusCtrl = $isFocused ? TextareaContainerFocused() : {};
  const errorCtrl = $error ? TextareaContainerError($error, $isFocused) : {};
  const positiveCtrl = $positive ? TextareaContainerPositive($positive) : {};
  const readonlyCtrl = props.readOnly ? TextareaReadonlyStyles(!!props.phantom) : {};
  const disabledCtrl = props.disabled ? TextareaDisabledStyles() : {};
  const resizable = props.resizable ? TextareaContainerResizable : {};
  const warningCtrl = warning ? TextareaContainerWarning(warning) : {};

  return {
    ...focusCtrl,
    ...errorCtrl,
    ...positiveCtrl,
    ...readonlyCtrl,
    ...disabledCtrl,
    ...resizable,
    ...warningCtrl,
  };
};

export const TextareaDisabledInputStyles = ($disabled: boolean) => {
  return {
    color: $disabled ? 'var(--epods--textarea-text-color-placeholder)' : 'var(--epods--textarea-text-color)',
    boxShadow: 'none', // it shouldn't be manipulated by the theme provider
    ...borderWidth('0'), // it shouldn't be manipulated by the theme provider
    backgroundColor: 'transparent', // it shouldn't be manipulated by the theme provider
  };
};

export const TextareaInputResizable = (props: IDummyProps) => {
  // Values shouldn't be manipulated by the theme provider
  if (props.resizable) {
    return {
      minHeight: '100px',
      minWidth: '100%',
      width: '100%',
      resize: 'vertical',
    };
  }
  return {};
};

export const TextareaSpacing = (props: any) => {
  const ph = props.size
    ? `var(--epods--textarea-${props.size}-padding-horizontal)`
    : 'var(--epods--textarea-default-padding-horizontal)';
  const pv = props.size
    ? `var(--epods--textarea-${props.size}-padding-vertical)`
    : 'var(--epods--textarea-default-padding-vertical)';
  return {
    ...paddingSize(pv, ph, pv, ph),
  };
};

const TextareaContainerFocused = () => {
  return {
    ...focusRingNoGap,
    // we need to override the :hover so we only have the focus ring
    ...borderColor('transparent !important'),
    backgroundColor: 'var(--epods--textarea-background-color)',
  };
};

const TextareaContainerError = ($error: boolean, $isFocused: boolean) => {
  return {
    ...borderColor($error ? 'var(--epods--textarea-border-color-error)' : 'var(--epods--textarea-border-color)'),
    backgroundColor: $error
      ? 'var(--epods--textarea-background-color-error)'
      : 'var(--epods--textarea-background-color)',
    boxShadow: $error
      ? $isFocused
        ? 'var(--epods--textarea-shadow-focused-error)'
        : 'var(--epods--textarea-shadow-error)'
      : 'none',
  };
};

const TextareaContainerPositive = ($positive: boolean) => {
  return {
    ...borderColor($positive ? 'var(--epods--textarea-border-color-positive)' : 'var(--epods--textarea-border-color)'),
    backgroundColor: $positive
      ? 'var(--epods--textarea-background-color-positive)'
      : 'var(--epods--textarea-background-color)',
  };
};

const TextareaContainerWarning = (warning: boolean) => {
  return {
    ...borderColor(warning ? 'var(--epods--textarea-border-color-warning)' : 'var(--epods--textarea-border-color)'),
    backgroundColor: warning
      ? 'var(--epods--textarea-background-color-warning)'
      : 'var(--epods--textarea-background-color)',
  };
};

const TextareaReadonlyStyles = (phantom: boolean) => {
  return {
    backgroundColor: 'var(--epods--textarea-background-color-readonly)',
    ...borderColor(phantom ? 'transparent' : 'var(--epods--textarea-border-color-readonly)'),
    ':hover': {
      backgroundColor: 'var(--epods--textarea-background-color-readonly)',
      ...borderColor('var(--epods--textarea-border-color)'),
    },
  };
};

const TextareaDisabledStyles = () => {
  return {
    ...borderColor('var(--epods--textarea-border-color-disabled)'),
    ...borderWidth('var(--epods--textarea-border-width)'),
    backgroundColor: 'var(--epods--textarea-background-color-disabled)',
    color: 'var(--epods--textarea-text-color-disabled)',
    ':hover': {
      backgroundColor: 'var(--epods--textarea-background-color-disabled)',
    },
  };
};

const TextareaContainerResizable = {
  maxWidth: '100%', // it shouldn't be manipulated by the theme provider
  width: '100%',
  //width: 'min-content', // it shouldn't be manipulated by the theme provider
};
