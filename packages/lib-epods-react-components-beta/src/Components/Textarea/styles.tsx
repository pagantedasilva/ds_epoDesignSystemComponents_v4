import { IDummyProps } from './types';

export const TextareaBaseStyle = ($theme: any, _props: IDummyProps , _isFocused: boolean) => {
	return {
		...borderWidth($theme.textarea.inputBorderWidth),
		borderBottomColor: $theme.colors.inputBorder,
		borderTopColor: $theme.colors.inputBorder,
		borderRightColor: $theme.colors.inputBorder,
		borderLeftColor: $theme.colors.inputBorder,
		marginBottom:'2px',
		marginTop:'2px',
		marginRight:'2px',
		marginLeft:'2px',
		':hover': {
			...borderColor($theme.colors.grey700),
		},
	};
};

export const TextareaBaseFontStyle = ($theme: any) => {
	return {
		size: $theme.textarea.textSize,
		lineHeight: $theme.textarea.textHeight,
		color: $theme.colors.grey950,
	};
};

export const TextareaEpoCustoms = ($theme: any, $isFocused: boolean, $error: boolean, $positive: boolean, props: IDummyProps ) => {
	const focusCtrl = $isFocused ? TextareaContainerFocused($theme, $isFocused) : {};
	const errorCtrl = $error ? TextareaContainerError($theme, $error) : {};
	const positiveCtrl = $positive ? TextareaContainerPositive($theme, $positive) : {};
	const readonlyCtrl = props.readonly ? TextareaReadonlyStyles($theme) : {};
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

export const TextareaDisabledInputStyles = ($theme: any, $disabled: boolean) => {
	return {
		color: $disabled ? $theme.colors.grey500 : $theme.colors.grey950,
		boxShadow: 'none', // it shouldn't be manipulated by the theme provider
		...borderWidth('0'), // it shouldn't be manipulated by the theme provider
		backgroundColor: 'transparent', // it shouldn't be manipulated by the theme provider
	};
};

export const TextareaInputResizable = (props: IDummyProps ) => {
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

export const TextareaSpacing = ($theme: any) => {
	return {
		paddingTop: $theme.textarea.paddingTop,
		paddingBottom: $theme.textarea.paddingBottom,
		paddingLeft: $theme.textarea.paddingLeft,
		paddingRight: $theme.textarea.paddingRight,
	};
};

const TextareaContainerFocused = ($theme: any, $isFocused: boolean) => {
	return {
		boxShadow: $isFocused ? '0 0 0 ' + $theme.textarea.inputFocusWidth + ' ' + $theme.colors.borderFocus : 'none',
		borderBottomColor: $theme.colors.inputBorder,
		borderTopColor: $theme.colors.inputBorder,
		borderRightColor: $theme.colors.inputBorder,
		borderLeftColor: $theme.colors.inputBorder,
	};
};

const TextareaContainerError = ($theme: any, $error: boolean) => {
	return {
		...borderColor($error ? $theme.colors.inputBorderError : $theme.colors.inputBorder),
		backgroundColor: $error ? $theme.colors.inputFillError : $theme.colors.white,
	};
};

const TextareaContainerPositive = ($theme: any, $positive: boolean) => {
	return {
		...borderColor($positive ? $theme.colors.inputBorderPositive : $theme.colors.inputBorder),
		backgroundColor: $positive ? $theme.colors.inputFillPositive : $theme.colors.white,
	};
};

const TextareaReadonlyStyles = ($theme: any) => {
	return {
		backgroundColor: $theme.colors.blueGrey50,
		':hover': {
			backgroundColor: $theme.colors.blueGrey50,
		},
	};
};

const TextareaDisabledStyles = ($theme: any) => {
	return {
		borderBottomColor: $theme.colors.inputBorder,
		borderTopColor: $theme.colors.inputBorder,
		borderRightColor: $theme.colors.inputBorder,
		borderLeftColor: $theme.colors.inputBorder,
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

const borderWidth = (value: string) => {
	return {
		borderTopWidth: value,
		borderBottomWidth: value,
		borderRightWidth: value,
		borderLeftWidth: value,
	}
}
const borderColor = (value: string) => {
	return {
		borderTopColor: value,
		borderBottomColor: value,
		borderRightColor: value,
		borderLeftColor: value,
	}
}