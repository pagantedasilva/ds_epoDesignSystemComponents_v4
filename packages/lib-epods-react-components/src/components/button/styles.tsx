/* eslint-disable @typescript-eslint/no-use-before-define */
const getshape = (scale: any) => {
	return {
		borderBottomLeftRadius: scale,
		borderBottomRightRadius: scale,
		borderTopRightRadius: scale,
		borderTopLeftRadius: scale,
	};
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const buttonBaseStyle = (_props: any) => {
	return {
		// margin: "0 16px 0 0",
		fontSize: 'var(--epods--font-size-p)',
		marginTop: '0',
		marginBottom: '0',
		marginLeft: '0',
		marginRight: '0',
		fontFamily: 'var(--epods--font-secondary-semibold)',
		verticalAlign: 'middle',
		borderLeftWidth: '0',
		borderRightWidth: '0',
		borderTopWidth: '0',
		borderBottomWidth: '0',
		position: 'relative',
		transitionDuration: '0 !important',
		':hover': {
			cursor: 'pointer',
		},
	};
};

export const buttonSizes = (props: any, initProps: any, childrenText: any) =>
	props.size === 'action'
		? {
				paddingTop: 'var(--epods--space-inset-s)',
				paddingBottom: 'var(--epods--space-inset-s)',
				paddingLeft:
					// si solo icono
					(!childrenText && !initProps.text && !initProps.iconBefore && initProps.iconAfter) ||
					(!childrenText && !initProps.text && !initProps.iconAfter && initProps.iconBefore)
						? 'var(--epods--space-inset-s)'
						: // si texto e icono derecha
						(childrenText || initProps.text) && !initProps.iconBefore && initProps.iconAfter
						? 'var(--epods--space-inset-m)'
						: // si texto e icono izquierda
						(childrenText || initProps.text) && initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-s)'
						: // si solo texto
						(childrenText || initProps.text) && !initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-m)'
						: 'var(--epods--space-inset-m)',
				paddingRight:
					// si solo icono
					(!childrenText && !initProps.text && !initProps.iconBefore && initProps.iconAfter) ||
					(!childrenText && !initProps.text && !initProps.iconAfter && initProps.iconBefore)
						? 'var(--epods--space-inset-s)'
						: // si texto e icono derecha
						(childrenText || initProps.text) && !initProps.iconBefore && initProps.iconAfter
						? 'var(--epods--space-inset-s)'
						: // si texto e icono izquierda
						(childrenText || initProps.text) && initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-m)'
						: // si solo texto
						(childrenText || initProps.text) && !initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-m)'
						: 'var(--epods--space-inset-m)',
				width: '100%',
				height:
					initProps.for === 'buttongroups'
						? initProps.navigationStyle
							? '100%'
							: 'var(--epods--toolbar-button-height)'
						: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
				minWidth:
					initProps.for === 'buttongroups'
						? 'var(--epods--toolbar-button-width)'
						: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
		  }
		: props.size === 'compact'
		? {
				paddingTop: 'var(--epods--space-inset-xs)',
				paddingBottom: 'var(--epods--space-inset-xs)',
				paddingLeft:
					// si solo icono
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconBefore &&
						initProps.iconAfter) ||
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconAfter &&
						initProps.iconBefore)
						? 'var(--epods--space-inset-xs)'
						: // si texto e icono derecha
						(childrenText || initProps.text) && !initProps.iconBefore && initProps.iconAfter
						? 'var(--epods--space-inset-s)'
						: // si texto e icono izquierda
						(childrenText || initProps.text) && initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-xs)'
						: // si solo texto
						(childrenText || initProps.text) && !initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-s)'
						: 'var(--epods--space-inset-s)',
				paddingRight:
					// si solo icono
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconBefore &&
						initProps.iconAfter) ||
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconAfter &&
						initProps.iconBefore)
						? 'var(--epods--space-inset-xs)'
						: // si texto e icono derecha
						(childrenText || initProps.text) && !initProps.iconBefore && initProps.iconAfter
						? 'var(--epods--space-inset-xs)'
						: // si texto e icono izquierda
						(childrenText || initProps.text) && initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-s)'
						: // si solo texto
						(childrenText || initProps.text) && !initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-s)'
						: 'var(--epods--space-inset-s)',
				height:
					initProps.for === 'buttongroups'
						? initProps.navigationStyle
							? '100%'
							: 'var(--epods--toolbar-button-height)'
						: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-xs) + var(--epods--space-inset-xs))',
				minWidth:
					initProps.for === 'buttongroups'
						? 'var(--epods--toolbar-button-width)'
						: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-xs) + var(--epods--space-inset-xs))',
		  }
		: props.size === 'default'
		? {
				paddingTop: 'var(--epods--space-inset-s)',
				paddingBottom: 'var(--epods--space-inset-s)',
				paddingLeft:
					// si solo icono
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconBefore &&
						initProps.iconAfter) ||
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconAfter &&
						initProps.iconBefore)
						? 'var(--epods--space-inset-s)'
						: // si texto e icono derecha
						(childrenText || initProps.text) && !initProps.iconBefore && initProps.iconAfter
						? 'var(--epods--space-inset-m)'
						: // si texto e icono izquierda
						(childrenText || initProps.text) && initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-s)'
						: // si solo texto
						(childrenText || initProps.text) && !initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-m)'
						: 'var(--epods--space-inset-m)',
				paddingRight:
					// si solo icono
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconBefore &&
						initProps.iconAfter) ||
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconAfter &&
						initProps.iconBefore)
						? 'var(--epods--space-inset-s)'
						: // si texto e icono derecha
						(childrenText || initProps.text) && !initProps.iconBefore && initProps.iconAfter
						? 'var(--epods--space-inset-s)'
						: // si texto e icono izquierda
						(childrenText || initProps.text) && initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-m)'
						: // si solo texto
						(childrenText || initProps.text) && !initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-m)'
						: 'var(--epods--space-inset-m)',
				height:
					initProps.for === 'buttongroups'
						? initProps.navigationStyle
							? '100%'
							: 'var(--epods--toolbar-button-height)'
						: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
				minWidth:
					initProps.for === 'buttongroups'
						? 'var(--epods--toolbar-button-width)'
						: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
		  }
		: props.size === 'large'
		? {
				paddingTop: 'var(--epods--space-inset-m)',
				paddingBottom: 'var(--epods--space-inset-m)',
				paddingLeft:
					// si solo icono
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconBefore &&
						initProps.iconAfter) ||
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconAfter &&
						initProps.iconBefore)
						? 'var(--epods--space-inset-m)'
						: // si texto e icono derecha
						(childrenText || initProps.text) && !initProps.iconBefore && initProps.iconAfter
						? 'var(--epods--space-inset-l)'
						: // si texto e icono izquierda
						(childrenText || initProps.text) && initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-m)'
						: // si solo texto
						(childrenText || initProps.text) && !initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-l)'
						: 'var(--epods--space-inset-l)',
				paddingRight:
					// si solo icono
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconBefore &&
						initProps.iconAfter) ||
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconAfter &&
						initProps.iconBefore)
						? 'var(--epods--space-inset-m)'
						: // si texto e icono derecha
						(childrenText || initProps.text) && !initProps.iconBefore && initProps.iconAfter
						? 'var(--epods--space-inset-m)'
						: // si texto e icono izquierda
						(childrenText || initProps.text) && initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-l)'
						: // si solo texto
						(childrenText || initProps.text) && !initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-l)'
						: 'var(--epods--space-inset-l)',
				height:
					initProps.for === 'buttongroups'
						? initProps.navigationStyle
							? '100%'
							: 'var(--epods--toolbar-button-height)'
						: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-m) + var(--epods--space-inset-m))',
				minWidth:
					initProps.for === 'buttongroups'
						? 'var(--epods--toolbar-button-width)'
						: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-m) + var(--epods--space-inset-m))',
		  }
		: {
				paddingTop: 'var(--epods--space-inset-s)',
				paddingBottom: 'var(--epods--space-inset-s)',
				paddingLeft:
					// si solo icono
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconBefore &&
						initProps.iconAfter) ||
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconAfter &&
						initProps.iconBefore)
						? 'var(--epods--space-inset-s)'
						: // si texto e icono derecha
						(childrenText || initProps.text) && !initProps.iconBefore && initProps.iconAfter
						? 'var(--epods--space-inset-m)'
						: // si texto e icono izquierda
						(childrenText || initProps.text) && initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-s)'
						: // si solo texto
						(childrenText || initProps.text) && !initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-m)'
						: 'var(--epods--space-inset-m)',
				paddingRight:
					// si solo icono
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconBefore &&
						initProps.iconAfter) ||
					((!childrenText || childrenText == '') &&
						!initProps.text &&
						!initProps.iconAfter &&
						initProps.iconBefore)
						? 'var(--epods--space-inset-s)'
						: // si texto e icono derecha
						(childrenText || initProps.text) && !initProps.iconBefore && initProps.iconAfter
						? 'var(--epods--space-inset-s)'
						: // si texto e icono izquierda
						(childrenText || initProps.text) && initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-m)'
						: // si solo texto
						(childrenText || initProps.text) && !initProps.iconBefore && !initProps.iconAfter
						? 'var(--epods--space-inset-m)'
						: 'var(--epods--space-inset-m)',
				height:
					initProps.for === 'buttongroups'
						? initProps.navigationStyle
							? '100%'
							: 'var(--epods--toolbar-button-height)'
						: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
				minWidth:
					initProps.for === 'buttongroups'
						? 'var(--epods--toolbar-button-width)'
						: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
		  };

export const shapes = (props: any) => {
	return props.shape === 'default'
		? { ...getshape('0px') }
		: props.shape === 'pill'
		? {}
		: props.shape === 'round'
		? {}
		: props.shape === 'square'
		? { ...getshape('0px') }
		: props.shape === 'last'
		? { ...getshape('0px 4px 4px 0px') }
		: props.shape === 'first'
		? { ...getshape('4px 0px 0px 4px') }
		: { ...getshape('4px') };
};

export const buttonKinds = (props: any, isSelected: boolean, navigationStyle: boolean | undefined) =>
	navigationStyle
		? buttonThemeNavigation(props, isSelected)
		: props.kind === 'primary'
		? buttonThemePrimary(props, isSelected)
		: props.kind === 'secondary'
		? buttonThemeSecondary(props, isSelected)
		: props.kind === 'tertiary'
		? buttonThemeTertiary(props, isSelected)
		: props.kind === 'minimal'
		? buttonThemeMinimal(props, isSelected)
		: props.kind === 'bluebrand'
		? buttonThemeBluebrand(props, isSelected)
		: props.kind === 'outline'
		? buttonThemeOutline(props, isSelected)
		: props.kind === 'tab'
		? buttonThemeTab(props, isSelected)
		: buttonThemePrimary(props, isSelected);

const buttonIconKindPrimary = (props: any) => {
	let varReturn = 'var(--epods--color-white)';
	if (props.isSelected) {
		varReturn = 'var(--epods--color-white)';
	}
	if (props.disabled) {
		varReturn = 'var(--epods--color-white)';
	}
	return varReturn;
};

const buttonIconKindSecondary = (props: any) => {
	let varReturn = 'var(--epods--color-primary)';
	if (props.isSelected) {
		varReturn = 'var(--epods--color-btn-secondary-active)';
	}
	if (props.disabled) {
		varReturn = 'var(--epods--color-btn-secondary-disabled)';
	}
	return varReturn;
};

const buttonIconKindTertiary = (props: any) => {
	let varReturn = 'var(--epods--color-primary)';
	if (props.isSelected) {
		varReturn = 'var(--epods--color-btn-secondary-active)';
	}
	if (props.disabled) {
		varReturn = 'var(--epods--color-btn-secondary-disabled)';
	}
	return varReturn;
};

const buttonIconKindMinimal = (props: any) => {
	let varReturn = 'var(--epods--color-progress-steps)';
	if (props.isSelected) {
		varReturn = 'var(--epods--color-progress-steps)';
	}
	if (props.disabled) {
		varReturn = 'var(--epods--color-pill)';
	}
	return varReturn;
};

const buttonIconKindBlueBrand = (props: any) => {
	let varReturn = 'var(--epods--color-brand-blue)';
	if (props.isSelected) {
		varReturn = 'var(--epods--color-white)';
	}
	if (props.disabled) {
		varReturn = 'var(--epods--color-white)';
	}
	return varReturn;
};
const buttonIconKindOutline = (props: any, isHover: any) => {
	let varReturn = 'var(--epods--color-outline)';
	if (props.isSelected) {
		varReturn = 'var(--epods--color-primary)';
	}
	if (props.disabled) {
		varReturn = 'var(--epods--color-btn-outline-disabled)';
	}
	if (isHover) varReturn = 'var(--epods--color-background-btn-outline-hover)';
	return varReturn;
};

export const buttonIconKinds = (props: any, isHover: any, navigationStyle: boolean | undefined) =>
	navigationStyle
		? buttonIconKindNavigation(props)
		: props.kind === 'primary'
		? buttonIconKindPrimary(props)
		: props.kind === 'secondary'
		? buttonIconKindSecondary(props)
		: props.kind === 'tertiary'
		? buttonIconKindTertiary(props)
		: props.kind === 'minimal'
		? buttonIconKindMinimal(props)
		: props.kind === 'bluebrand'
		? buttonIconKindBlueBrand(props)
		: props.kind === 'outline'
		? buttonIconKindOutline(props, isHover)
		: 'var(--epods--color-white)';

const buttonThemePrimary = (props: any, isSelected: boolean) => {
	return {
		backgroundColor:
			props.isSelected || isSelected
				? 'var(--epods--color-background-btn-primary-active)'
				: 'var(--epods--color-primary)',
		color: 'var(--epods--color-white)',
		fontSize: 'var(--epods--font-size-p)',
		':hover': {
			color: 'var(--epods--color-white)',
			// textDecoration: "underline"
			backgroundColor:
				props.isSelected || isSelected
					? 'var(--epods--color-background-btn-primary-active-hover)'
					: 'var(--epods--color-background-btn-primary-hover)',
		},
		':active': {
			backgroundColor: 'var(--epods--color-background-btn-primary-active)',
			color: 'var(--epods--color-white)',
		},
		':disabled': {
			backgroundColor: 'var(--epods--color-background-btn-primary-disabled)',
			color: 'var(--epods--color-btn-primary-disabled)',
			cursor: 'default',
		},
		':focus': buttonFocus,
	};
};

const buttonThemeSecondary = (props: any, isSelected: boolean) => {
	return {
		backgroundColor:
			props.isSelected || isSelected
				? 'var(--epods--color-background-btn-secondary-active)'
				: 'var(--epods--color-background-btn-secondary)',
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-btn-secondary-active)'
				: 'var(--epods--color-btn-secondary-active)',
		fontSize: 'var(--epods--font-size-p)',
		':hover': {
			backgroundColor:
				props.isSelected || isSelected
					? 'var(--epods--color-background-btn-secondary-active-hover)'
					: 'var(--epods--color-background-btn-secondary-hover)',
		},
		':active': {
			backgroundColor: 'var(--epods--color-background-btn-secondary-active)',
			color: 'var(--epods--color-btn-secondary-active)',
		},
		':disabled': {
			backgroundColor: 'var(--epods--color-background-btn-secondary-disabled)',
			color: 'var(--epods--color-btn-secondary-disabled)',
			cursor: 'default',
		},
		':focus': buttonFocus,
	};
};

const buttonThemeTertiary = (props: any, isSelected: boolean) => {
	return {
		backgroundColor:
			props.isSelected || isSelected ? 'var(--epods--color-background-btn-secondary-hover)' : 'transparent',
		color: props.isSelected || isSelected ? 'var(--epods--color-btn-link-active)' : 'var(--epods--color-primary)',
		fontSize: 'var(--epods--font-size-p)',
		':hover': {
			color: 'var(--epods--color-btn-link-hover)',
			// textDecoration: "underline"
			backgroundColor: 'var(--epods--color-background-btn-secondary-hover)',
		},
		':active': {
			color: 'var(--epods--color-btn-link-active)',
			backgroundColor: 'var(--epods--color-background-btn-secondary-active-hover)',
			// textDecoration: "underline"
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-btn-link-disabled)',
			// textDecoration: "none"
		},
		':focus': buttonFocus,
	};
};

const buttonThemeMinimal = (props: any, isSelected: boolean) => {
	return {
		backgroundColor: 'transparent',
		color:
			props.isSelected || isSelected
				? 'var(--epods--color-progress-steps)'
				: 'var(--epods--color-progress-steps)',
		fontSize: 'var(--epods--font-size-p)',
		':hover': {
			color: 'var(--epods--color-progress-steps)',
			// textDecoration: "underline"
			backgroundColor: 'var(--epods--color-background-btn-secondary-hover)',
		},
		':active': {
			color: 'var(--epods--color-progress-steps)',
			// textDecoration: "underline"
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-btn-link-disabled)',
			// textDecoration: "none"
		},
		':focus': buttonFocus,
	};
};

const buttonThemeBluebrand = (props: any, isSelected: boolean) => {
	return {
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-brand-blue)' : 'white',
		color: props.isSelected || isSelected ? 'white' : 'var(--epods--color-brand-blue)',
		fontSize: 'var(--epods--font-size-p)',
		':hover': {
			color: props.isSelected || isSelected ? 'white' : 'var(--epods--color-link-current)',
			backgroundColor:
				props.isSelected || isSelected
					? 'var(--epods--color-brand-grey-hover)'
					: 'var(--epods--color-background-btn-secondary-hover)',
		},
		':active': {
			color: 'white',
			backgroundColor: 'var(--epods--color-link-current)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--color-btn-link-disabled)',
		},
		':focus': buttonFocus,
	};
};

const buttonThemeOutline = (props: any, isSelected: boolean) => {
	return {
		borderTopWidth: '1px',
		borderBottomWidth: '1px',
		borderLeftWidth: '1px',
		borderRightWidth: '1px',
		borderTopStyle: 'solid',
		borderBottomStyle: 'solid',
		borderLeftStyle: 'solid',
		borderRightStyle: 'solid',
		borderTopColor: 'var(--epods--border-color)',
		borderBottomColor: 'var(--epods--border-color)',
		borderRightColor: 'var(--epods--border-color)',
		borderLeftColor: 'var(--epods--border-color)',
		borderTopRadius: '0px',
		borderBottomRadius: '0px',
		borderLeftRadius: '0px',
		borderRightRadius: '0px',
		marginRight: '0px',
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-btn-outline-active)' : 'white',
		fontSize: 'var(--epods--font-size-p)',
		zIndex: props.isSelected || isSelected ? 1 : 0,
		':hover': {
			backgroundColor: 'var(--epods--border-color)',
		},
		':active': {
			backgroundColor: 'var(--epods--color-btn-outline-active)',
		},
		':disabled': {
			cursor: 'default',
			backgroundColor: 'white',
			':hover': {
				backgroundColor: 'white',
			},
		},
		':focus': buttonFocus,
	};
};

const buttonThemeTab = (props: any, isSelected: boolean) => {
	return {
		backgroundColor: 'white',
		color: props.isSelected || isSelected ? 'var(--epods--tab-color-active)' : 'var(--epods--tab-color-default)',
		fontSize: 'var(--epods--font-size-p)',
		':hover': {
			color: 'var(--epods--tab-color-hover)',
		},
		':active': {
			color: 'var(--epods--tab-color-active)',
		},
		':disabled': {
			cursor: 'default',
			color: 'var(--epods--tab-color-disabled)',
		},
		':focus': buttonFocus,
	};
};

const buttonThemeNavigation = (props: any, isSelected: boolean) => {
	return {
		backgroundColor: props.isSelected || isSelected ? 'var(--epods--color-header-navigation-focus)' : 'transparent',
		color: props.isSelected || isSelected ? 'var(--epods--color-primary)' : 'var(--epods--color-outline)',
		marginTop: '1px',
		marginBottom: '1px',
		flexGrow: '0',
		flexShrink: '0',
		flexBasis: 'var(--epods-button-theme-navigation-width)',
		fontSize: 'var(--epods--font-size-p)',
		width: 'var(--epods-button-theme-navigation-width)',
		height: 'var(--epods-button-theme-navigation-height)',
		':hover': {
			backgroundColor: 'var(--epods--color-header-navigation-focus)',
		},
		':active': {
			backgroundColor: 'var(--epods--color-header-navigation-focus)',
			color: 'var(--epods--tab-color-active)',
		},
		':disabled': {
			backgroundColor: 'transparent',
			cursor: 'default',
			color: 'var(--epods--tab-color-disabled)',
		},
		':focus': {
			outlineColor: 'var(--epods--color-header-navigation-focus)',
			outlineStyle: 'solid',
			outlineWidth: '2px',
		},
	};
};

const buttonIconKindNavigation = (props: any) => {
	let varReturn = 'var(--epods--color-header-navigation-disabled)';
	if (props.isSelected) {
		varReturn = 'var(--epods--color-primary)';
	}
	if (props.disabled) {
		varReturn = 'var(--epods--color-header-navigation-disabled)';
	}
	return varReturn;
};

const buttonFocus = {
	outlineColor: 'var(--epods--color-focus)',
	outlineOffset: '-3px',
	outlineStyle: 'solid',
	outlineWidth: '2px',
};
