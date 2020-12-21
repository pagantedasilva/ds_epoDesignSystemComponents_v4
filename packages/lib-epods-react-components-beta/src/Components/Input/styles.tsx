export const InputBaseStyle = ($theme, _props: any, _isFocused: boolean) => {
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
		height: $theme.input.inputHeight,
		alignItems: 'center',
		backgroundColor: $theme.colors.white,
	};
};

export const InputBaseFontStyle = $theme => {
	return {
		maxWidth: '100%',
		minWidth: '0',
		...$theme.typography.fontBaseP,
		fontSize: 'max(var(--epods--font-size-p), 16px)',
		color: $theme.colors.grey950,
	};
};

export const InputSpacing = ($theme, props) => {
	return {
		paddingTop: $theme.input.inputPaddingTopBottom,
		paddingBottom: $theme.input.inputPaddingTopBottom,
		paddingLeft: props.iconBefore ? '0' : $theme.input.inputPaddingSide,
	};
};

const InputContainerFocused = ($theme, $isFocused) => {
	return {
		boxShadow: $isFocused ? '0 0 0 ' + $theme.input.inputFocusWidth + ' ' + $theme.colors.borderFocus : 'none',
		borderBottomColor: $theme.colors.inputBorder,
		borderTopColor: $theme.colors.inputBorder,
		borderRightColor: $theme.colors.inputBorder,
		borderLeftColor: $theme.colors.inputBorder,
	};
};

const InputContainerError = ($theme, $error) => {
	return {
		borderColor: $error ? $theme.colors.inputBorderError : $theme.colors.inputBorder,
		backgroundColor: $error ? $theme.colors.inputFillError : $theme.colors.white,
	};
};

const InputContainerPositive = ($theme, $positive) => {
	return {
		borderColor: $positive ? $theme.colors.inputBorderPositive : $theme.colors.inputBorder,
		backgroundColor: $positive ? $theme.colors.inputFillPositive : $theme.colors.white,
	};
};

const InputReadonlyStyles = $theme => {
	return {
		backgroundColor: $theme.colors.blueGrey50,
		':hover': {
			backgroundColor: $theme.colors.blueGrey50,
		},
	};
};

const InputDisabledStyles = $theme => {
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

export const InputEpoCustoms = ($theme, $isFocused, $error, $positive, props) => {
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

export const InputDisabledStyle = ($theme, props) => {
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

export const InputColorStyle = ($theme, props) => {
	if (props.type === 'color') {
		return {
			height: $theme.input.inputColorHeightP,
			paddingBottom: '0',
			paddingTop: '0',
		};
	}
};

export const IconBeforeInputStyles = $theme => {
	return {
		paddingLeft: $theme.input.inputPaddingLeftIconBefore,
		paddingRight: $theme.input.inputPaddingRightIconBefore,
		alignItems: 'center',
		display: 'flex',
	};
};

export const IconAfterInputStyles = $theme => {
	return {
		paddingRight: $theme.input.inputPaddingRightIconAfter,
		alignItems: 'center',
		display: 'flex',
	};
};
