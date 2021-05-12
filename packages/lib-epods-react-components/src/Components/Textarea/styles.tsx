import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { borderColor, borderWidth, marginSize, paddingSize } from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';

export const TextareaBaseStyle = ($theme: typeof Theme, _props: IDummyProps, _isFocused: boolean) => {
	console.log('$theme.textarea :: ', $theme.textarea);
	console.log('$theme.colors :: ', $theme.colors);

	return {
		...borderWidth($theme.textarea.inputBorderWidth),
		...borderColor($theme.colors.inputBorder),
		...marginSize('2px', '2px', '2px', '2px'),
		':hover': {
			...borderColor($theme.colors.grey700),
		},
	};
};

export const TextareaBaseFontStyle = ($theme: typeof Theme) => {
	return {
		size: $theme.textarea.textSize,
		lineHeight: $theme.textarea.textHeight,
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
	const disabledCtrl = props.disabled ? TextareaDisabledStyles($theme) : {};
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
		color: $disabled ? $theme.colors.grey500 : $theme.colors.grey950,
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
			minWidth: '300px',
			width: '100vw', // fill all available space up to parent max-width
			resize: 'both',
		};
	}
	return {};
};

export const TextareaSpacing = ($theme: typeof Theme) => {
	return {
		...paddingSize(
			$theme.textarea.paddingTop,
			$theme.textarea.paddingRight,
			$theme.textarea.paddingBottom,
			$theme.textarea.paddingLeft,
		),
	};
};

const TextareaContainerFocused = ($theme: typeof Theme, $isFocused: boolean) => {
	return {
		boxShadow: $isFocused ? '0 0 0 ' + $theme.textarea.inputFocusWidth + ' ' + $theme.colors.borderFocus : 'none',
		...borderColor($theme.colors.inputBorder),
	};
};

const TextareaContainerError = ($theme: typeof Theme, $error: boolean) => {
	return {
		...borderColor($error ? $theme.colors.inputBorderError : $theme.colors.inputBorder),
		backgroundColor: $error ? $theme.colors.inputFillError : $theme.colors.white,
	};
};

const TextareaContainerPositive = ($theme: typeof Theme, $positive: boolean) => {
	return {
		...borderColor($positive ? $theme.colors.inputBorderPositive : $theme.colors.inputBorder),
		backgroundColor: $positive ? $theme.colors.inputFillPositive : $theme.colors.white,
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
		backgroundColor: $theme.colors.white,
		color: $theme.colors.grey500,
		':hover': {
			backgroundColor: $theme.colors.white,
		},
	};
};

const TextareaContainerResizable = {
	maxWidth: '100%', // it shouldn't be manipulated by the theme provider
	width: 'min-content', // it shouldn't be manipulated by the theme provider
};
