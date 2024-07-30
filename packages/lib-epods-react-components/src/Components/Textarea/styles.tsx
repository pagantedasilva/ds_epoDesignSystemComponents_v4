import { focusRingNoGap } from '../../Themes/base/focusRing';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { borderColor, borderWidth, marginSize, paddingSize } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';

export const TextareaBaseStyle = ($theme: typeof Theme, props: IDummyProps, _isFocused: boolean) => {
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

export const TextareaBaseFontStyle = ($theme: typeof Theme, props: IDummyProps) => {
	return {
		fontSize: props.size
			? `var(--epods--textarea-${props.size}-font-size)`
			: 'var(--epods--textarea-default-font-size)',
		lineHeight: props.size
			? `var(--epods--textarea-${props.size}-line-height-size)`
			: 'var(--epods--textarea-default-line-height-size)',
		fontWeight: 100,
		fontFamily: 'var(--epods--font-secondary)',
		color: 'var(--epods--textarea-text-color)',
	};
};

export const TextareaEpoCustoms = (
  {
    $theme,
    $isFocused,
    $error,
    $positive,
    warning,
  }: { $theme: any; $isFocused: boolean; $error: boolean; $positive: boolean; warning: boolean },
  props: IDummyProps
) => {
  const focusCtrl = $isFocused ? TextareaContainerFocused($theme, $isFocused) : {};
  const errorCtrl = $error ? TextareaContainerError($theme, $error) : {};
  const positiveCtrl = $positive ? TextareaContainerPositive($theme, $positive) : {};
  const readonlyCtrl = props.readOnly ? TextareaReadonlyStyles($theme, !!props.phantom) : {};
  const disabledCtrl = props.disabled ? TextareaDisabledStyles($theme) : {};
  const resizable = props.resizable ? TextareaContainerResizable : {};
  const warningCtrl = warning ? TextareaContainerWarning($theme, warning) : {};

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

export const TextareaDisabledInputStyles = ($theme: typeof Theme, $disabled: boolean) => {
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

export const TextareaSpacing = ($theme: typeof Theme, props: any) => {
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

const TextareaContainerFocused = ($theme: typeof Theme, $isFocused: boolean) => {
	return {
		...focusRingNoGap,
		// we need to override the :hover so we only have the focus ring
		...borderColor('transparent !important'),
		backgroundColor: 'var(--epods--textarea-background-color)',
	};
};

const TextareaContainerError = ($theme: typeof Theme, $error: boolean) => {
	return {
		...borderColor($error ? 'var(--epods--textarea-border-color-error)' : 'var(--epods--textarea-border-color)'),
		backgroundColor: $error
			? 'var(--epods--textarea-background-color-error)'
			: 'var(--epods--textarea-background-color)',
	};
};

const TextareaContainerPositive = ($theme: typeof Theme, $positive: boolean) => {
	return {
		...borderColor(
			$positive ? 'var(--epods--textarea-border-color-positive)' : 'var(--epods--textarea-border-color)',
		),
		backgroundColor: $positive
			? 'var(--epods--textarea-background-color-positive)'
			: 'var(--epods--textarea-background-color)',
	};
};

const TextareaContainerWarning = ($theme: any, warning: boolean) => {
	return {
		...borderColor(warning ? 'var(--epods--textarea-border-color-warning)' : 'var(--epods--textarea-border-color)'),
		backgroundColor: warning
			? 'var(--epods--textarea-background-color-warning)'
			: 'var(--epods--textarea-background-color)',
	};
};

const TextareaReadonlyStyles = ($theme: typeof Theme, phantom: boolean) => {
	return {
		backgroundColor: 'var(--epods--textarea-background-color-readonly)',
		...borderColor(phantom ? 'transparent' : 'var(--epods--textarea-border-color-readonly)'),
		':hover': {
			backgroundColor: 'var(--epods--textarea-background-color-readonly)',
			...borderColor('var(--epods--textarea-border-color)'),
		},
	};
};

const TextareaDisabledStyles = ($theme: typeof Theme) => {
	return {
		...borderColor('var(--epods--textarea-border-color)'),
		...borderWidth('var(--epods--textarea-border-width)'),
		backgroundColor: 'var(--epods--textarea-background-color)',
		color: 'var(--epods--color-text-disabled)',
		':hover': {
			backgroundColor: 'var(--epods--textarea-background-color)',
		},
	};
};

const TextareaContainerResizable = {
  maxWidth: '100%', // it shouldn't be manipulated by the theme provider
  width: '100%',
  //width: 'min-content', // it shouldn't be manipulated by the theme provider
};
