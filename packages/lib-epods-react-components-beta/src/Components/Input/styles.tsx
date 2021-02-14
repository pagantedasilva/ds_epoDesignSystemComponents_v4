import { IDummyProps, ISmartProps } from './types';

export const InputBaseStyle = ($theme: any, _props: IDummyProps, _isFocused: boolean) => {
	return {
		borderWidth: $theme.input.inputBorderWidth,
		borderBottomColor: $theme.colors.inputBorder,
		borderTopColor: $theme.colors.inputBorder,
		borderRightColor: $theme.colors.inputBorder,
		borderLeftColor: $theme.colors.inputBorder,
		borderRadius: '4px',
		borderStyle: 'solid',
		margin: '2px',
		':hover': {
			borderColor: $theme.input.inputHoverBorder,
		},
		height: _props.size == "large" ? "42px" :
			_props.size == "compact" ? "26px" 
			: $theme.input.inputHeight,
		alignItems: 'center',
		backgroundColor: $theme.colors.white,
	};
};

export const InputBaseFontStyle = ($theme: any) => {
	return {
		maxWidth: '100%',
		minWidth: '0',
		...$theme.typography.fontBaseP,
		fontSize: 'max(var(--epods--font-size-p), 16px)',
		color: $theme.colors.grey950,
	};
};

export const InputSpacing = ($theme: any, props: IDummyProps) => {
	return {
		paddingTop: $theme.input.inputPaddingTopBottom,
		paddingBottom: $theme.input.inputPaddingTopBottom,
		paddingLeft: props.iconBefore ? '0' : $theme.input.inputPaddingSide,
	};
};

const InputContainerFocused = ($theme: any, $isFocused: boolean) => {
	return {
		boxShadow: $isFocused ? '0 0 0 ' + $theme.input.inputFocusWidth + ' ' + $theme.colors.borderFocus : 'none',
		borderBottomColor: $theme.colors.inputBorder,
		borderTopColor: $theme.colors.inputBorder,
		borderRightColor: $theme.colors.inputBorder,
		borderLeftColor: $theme.colors.inputBorder,
	};
};

const InputContainerError = ($theme: any, $error: boolean) => {
	return {
		borderColor: $error ? $theme.colors.inputBorderError : $theme.colors.inputBorder,
		backgroundColor: $error ? $theme.colors.inputFillError : $theme.colors.white,
	};
};

const InputContainerPositive = ($theme: any, $positive: boolean) => {
	return {
		borderColor: $positive ? $theme.colors.inputBorderPositive : $theme.colors.inputBorder,
		backgroundColor: $positive ? $theme.colors.inputFillPositive : $theme.colors.white,
	};
};

const InputReadonlyStyles = ($theme: any) => {
	return {
		backgroundColor: $theme.colors.blueGrey50,
		':hover': {
			backgroundColor: $theme.colors.blueGrey50,
		},
	};
};

const InputDisabledStyles = ($theme: any) => {
	return {
		borderBottomColor: $theme.colors.inputBorder,
		borderTopColor: $theme.colors.inputBorder,
		borderRightColor: $theme.colors.inputBorder,
		borderLeftColor: $theme.colors.inputBorder,
		borderWidth: $theme.input.inputBorderWidth,
		backgroundColor: $theme.colors.white,
		color: $theme.colors.grey500,
		':hover': {
			backgroundColor: $theme.colors.white,
		},
	};
};

export const InputEpoCustoms = ($theme: any, $isFocused: boolean, $error: boolean, $positive: boolean, props: IDummyProps) => {
	const focusCtrl = $isFocused ? InputContainerFocused($theme, $isFocused) : {};
	const errorCtrl = $error ? InputContainerError($theme, $error) : {};
	const positiveCtrl = $positive ? InputContainerPositive($theme, $positive) : {};
	const readonlyCtrl = props.readonly && !props.disabled ? InputReadonlyStyles($theme) : {};
	const disabledCtrl = props.disabled && !props.readonly ? InputDisabledStyles($theme) : {};
	const readOnlyColorType = props.readonly && props.disabled ? { background: $theme.colors.blueGrey50 } : {};

	return {
		...focusCtrl,
		...errorCtrl,
		...positiveCtrl,
		...readonlyCtrl,
		...disabledCtrl,
		...readOnlyColorType,
	};
};

export const ForceRemoveBorders = {
	maxWidth: '100%',
	boxShadow: 'none !important',
	borderTopWidth: '0 !important',
	borderBottomWidth: '0 !important',
	borderRightWidth: '0 !important',
	borderLeftWidth: '0 !important',
};

export const InputDisabledStyle = ($theme: any, props: IDummyProps) => {
	if (props.disabled && !props.readonly) {
		return {
			opacity: 0.5,
		};
	}
	if (props.disabled) {
		return {
			cursor: 'hand',
		};
	}
};

export const InputColorStyle = ($theme: any, props: IDummyProps) => {
	if (props.type === 'color') {
		return {
			height: $theme.input.inputColorHeightP,
			paddingBottom: '0',
			paddingTop: '0',
		};
	}
};

export const IconBeforeInputStyles = ($theme: any) => {
	return {
		paddingLeft: $theme.input.inputPaddingLeftIconBefore,
		paddingRight: $theme.input.inputPaddingRightIconBefore,
		alignItems: 'center',
		display: 'flex',
	};
};

export const IconAfterInputStyles = ($theme: any) => {
	return {
		paddingRight: $theme.input.inputPaddingRightIconAfter,
		alignItems: 'center',
		display: 'flex',
	};
};
