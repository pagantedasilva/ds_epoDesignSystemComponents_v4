export const InputBaseStyle = ($theme, _props: any, _isFocused: boolean) => {
	console.log('THEME', $theme);
	return {
		borderWidth: $theme.textarea.inputBorderWidth,
		borderBottomColor: $theme.colors.inputBorder,
		borderTopColor: $theme.colors.inputBorder,
		borderRightColor: $theme.colors.inputBorder,
		borderLeftColor: $theme.colors.inputBorder,
		borderRadius: '4px',
		borderStyle: 'solid',
		margin: '2px',
		':hover': {
			borderColor: $theme.colors.grey700,
		},
	};
};

export const InputBaseFontStyle = $theme => {
	return {
		...$theme.typography.fontBaseP,
		color: $theme.colors.grey950,
	};
};

export const InputEpoCustoms = ($theme, $isFocused, $error, $positive, props) => {
	const focusCtrl = $isFocused ? InputContainerFocused($theme, $isFocused) : {};
	const errorCtrl = $error ? InputContainerError($theme, $error) : {};
	const positiveCtrl = $positive ? InputContainerPositive($theme, $positive) : {};
	const readonlyCtrl = props.readonly ? InputReadonlyStyles($theme) : {};
	const disabledCtrl = props.disabled ? InputDisabledStyles($theme) : {};
	const resizable = props.resizable ? InputContainerResizable : {};

	return {
		...focusCtrl,
		...errorCtrl,
		...positiveCtrl,
		...readonlyCtrl,
		...disabledCtrl,
		...resizable,
	};
};

// TODO: check if it is needed
/* export const InputDisabledInputStyles = ($theme, $disabled) => {
	return {
		color: $disabled ? $theme.colors.grey500 : $theme.colors.grey950,
		boxShadow: 'none', // it shouldn't be manipulated by the theme provider
		border: '0', // it shouldn't be manipulated by the theme provider
		background: 'transparent', // it shouldn't be manipulated by the theme provider
	}
}; */

export const InputInputResizable = props => {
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

export const InputSpacing = $theme => {
	return {
		paddingTop: '6px',
		paddingBottom: '6px',
		paddingLeft: '8px',
		paddingRight: '18px',
	};
};

const InputContainerFocused = ($theme, $isFocused) => {
	return {
		boxShadow: $isFocused ? '0 0 0 ' + $theme.textarea.inputFocusWidth + ' ' + $theme.colors.borderFocus : 'none',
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
		borderWidth: $theme.textarea.inputBorderWidth,
		backgroundColor: $theme.colors.white,
		color: $theme.colors.grey500,
		':hover': {
			backgroundColor: $theme.colors.white,
		},
	};
};

const InputContainerResizable = {
	maxWidth: '100%', // it shouldn't be manipulated by the theme provider
	width: 'min-content', // it shouldn't be manipulated by the theme provider
};

export const InputBaseSizes = (props: any) => {
	return {
		height:
			props.size === 'compact'
				? '18px'
				: props.size === 'default'
				? '28px'
				: props.size === 'large'
				? '42px'
				: '28px',
	};
};

export const ForceRemoveBorders = {
	boxShadow: 'none !important',
	borderTopWidth: '0 !important',
	borderBottomWidth: '0 !important',
	borderRightWidth: '0 !important',
	borderLeftWidth: '0 !important',
};

export const IconBeforeInputStyles = {
	color: '#5E7C8F !important', // TODO: REVIEW, use color property of icon? is it really neccessary?
	paddingLeft: 'var(--epods--space-inset-s)',
	paddingRight: '0',
	alignItems: 'center',
	display: 'flex',
};

export const IconAfterInputStyles = {
	color: '#5E7C8F !important', // TODO: REVIEW, use color property of icon? is it really neccessary?
	paddingLeft: '0',
	paddingRight: 'var(--epods--space-inset-s)',
	alignItems: 'center',
	display: 'flex',
};
