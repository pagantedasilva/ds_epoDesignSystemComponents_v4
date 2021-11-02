import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { borderColor, borderWidth, marginSize, paddingSize } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';
import { TextareaProps as BaseUITextareaProps } from 'baseui/textarea';

export const TextareaBaseStyle = ($theme: typeof Theme, _props: IDummyProps, _isFocused: boolean) => {
	return {
		...borderWidth($theme.textarea.inputBorderWidth),
		...borderColor($theme.colors.inputBorder),
		...marginSize('0.2rem', '0.2rem', '0.2rem', '0.2rem'),
		':hover': {
			...borderColor($theme.input.inputHoverBorder),
		},
	};
};

export const TextareaBaseFontStyle = ($theme: typeof Theme, props: IDummyProps) => {
	return {
		//size: $theme.textarea.textSize,
		fontSize:
			props.size === 'large'
				? 'var(--epods--textarea-large-font-size)'
				: props.size === 'compact'
				? 'var(--epods--textarea-compact-font-size)'
				: props.size === 'mini'
				? 'var(--epods--textarea-mini-font-size)'
				: 'var(--epods--textarea-default-font-size)',
		lineHeight:
			props.size === 'large'
				? 'var(--epods--textarea-large-line-height-size)'
				: props.size === 'compact'
				? 'var(--epods--textarea-compact-line-height-size)'
				: props.size === 'mini'
				? 'var(--epods--textarea-mini-line-height-size)'
				: 'var(--epods--textarea-default-line-height-size)',
		fontWeight: 100,
		fontFamily: 'var(--epods--font-secondary)',
		//$theme.textarea.textHeight,
		color: $theme.colors.grey950,
	};
};

export const TextareaEpoCustoms = (
	$theme: any,
	$isFocused: boolean,
	$error: boolean,
	$positive: boolean,
	props: IDummyProps,
) => {
	const focusCtrl = $isFocused ? TextareaContainerFocused($theme, $isFocused) : {};
	const errorCtrl = $error ? TextareaContainerError($theme, $error) : {};
	const positiveCtrl = $positive ? TextareaContainerPositive($theme, $positive) : {};
	const readonlyCtrl = props.readOnly ? TextareaReadonlyStyles($theme) : {};
	const disabledCtrl = props.disabled || props['aria-disabled'] ? TextareaDisabledStyles($theme) : {};
	const resizable = props.resizable ? TextareaContainerResizable : {};

	return {
		...focusCtrl,
		...errorCtrl,
		...positiveCtrl,
		...readonlyCtrl,
		...disabledCtrl,
		...resizable,
	};
};

export const TextareaDisabledInputStyles = ($theme: typeof Theme, $disabled: boolean) => {
	return {
		color: $disabled ? $theme.textarea.textareaPlaceholderColor : $theme.textarea.textareaTextColor,
		boxShadow: 'none', // it shouldn't be manipulated by the theme provider
		...borderWidth('0'), // it shouldn't be manipulated by the theme provider
		backgroundColor: 'transparent', // it shouldn't be manipulated by the theme provider
	};
};

export const TextareaInputResizable = (props: IDummyProps) => {
	// Values shouldn't be manipulated by the theme provider
	if (props.resizable) {
		return {
			minHeight: '10rem',
			minWidth: '30rem',
			width: '100vw', // fill all available space up to parent max-width
			resize: 'both',
		};
	}
	return {};
};

export const TextareaSpacing = ($theme: typeof Theme, props: any) => {
	const ph =
		props.size === 'large'
			? 'var(--epods--textarea-large-padding-horizontal)'
			: props.size === 'compact'
			? 'var(--epods--textarea-compact-padding-horizontal)'
			: props.size === 'mini'
			? 'var(--epods--textarea-mini-padding-horizontal)'
			: 'var(--epods--textarea-default-padding-horizontal)';
	const pv =
		props.size === 'large'
			? 'var(--epods--textarea-large-padding-vertical)'
			: props.size === 'compact'
			? 'var(--epods--textarea-compact-padding-vertical)'
			: props.size === 'mini'
			? 'var(--epods--textarea-mini-padding-vertical)'
			: 'var(--epods--textarea-default-padding-vertical)';

	return {
		...paddingSize(pv, ph, pv, ph),
	};
};

const TextareaContainerFocused = ($theme: typeof Theme, $isFocused: boolean) => {
	return {
		boxShadow: $isFocused ? '0 0 0 ' + $theme.textarea.inputFocusWidth + ' ' + $theme.colors.borderFocus : 'none',
		...borderColor($theme.colors.inputBorder),
		backgroundColor: $theme.colors.inputFill,
	};
};

const TextareaContainerError = ($theme: typeof Theme, $error: boolean) => {
	return {
		...borderColor($error ? $theme.colors.inputBorderError : $theme.colors.inputBorder),
		backgroundColor: $error ? $theme.colors.inputFillError : $theme.colors.inputFill,
	};
};

const TextareaContainerPositive = ($theme: typeof Theme, $positive: boolean) => {
	return {
		...borderColor($positive ? $theme.colors.inputBorderPositive : $theme.colors.inputBorder),
		backgroundColor: $positive ? $theme.colors.inputFillPositive : $theme.colors.inputFill,
	};
};

const TextareaReadonlyStyles = ($theme: typeof Theme) => {
	return {
		backgroundColor: $theme.colors.blueGrey50,
		':hover': {
			backgroundColor: $theme.colors.blueGrey50,
		},
	};
};

const TextareaDisabledStyles = ($theme: typeof Theme) => {
	return {
		...borderColor($theme.colors.inputBorder),
		...borderWidth($theme.textarea.inputBorderWidth),
		backgroundColor: $theme.colors.inputFill,
		color: $theme.colors.grey500,
		':hover': {
			backgroundColor: $theme.colors.inputFill,
		},
	};
};

const TextareaContainerResizable = {
	maxWidth: '100%', // it shouldn't be manipulated by the theme provider
	width: 'min-content', // it shouldn't be manipulated by the theme provider
};
