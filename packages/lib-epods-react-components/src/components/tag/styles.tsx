export const variantStyle = (closeable: boolean | undefined, variant: string | undefined) => {
	if (variant === 'outlined') {
		if (closeable === false) {
			return {
				backgroundColor: 'var(-epods--color-tag-outline)',
				borderColor: 'var(--epods--color-tag-outline-border)',
			};
		} else {
			return {
				backgroundColor: 'var(-epods--color-tag-outline)',
				borderColor: 'var(--epods--color-tag-outline-border)',

				':hover': {
					backgroundColor: 'var(--epods--color-tag-hover)',
					borderColor: 'var(--epods--color-tag-outline-border)',
				},
				':active': {
					backgroundColor: 'var(--epods--color-tag-active)',
					borderColor: 'var(--epods--color-tag-outline-border)',
				},
			};
		}
	}
	if (variant === 'light') {
		if (closeable === false) {
			return {
				backgroundColor: 'var(--epods--color-tag-light)',
				borderColor: 'var(---epods--color-tag-light)',
			};
		} else {
			return {
				backgroundColor: 'var(--epods--color-tag-light)',
				borderColor: 'var(---epods--color-tag-light)',
				//zIndex: 10000,
				':hover': {
					backgroundColor: 'var(--epods--color-tag-hover)',
					borderColor: 'var(---epods--color-tag-hover)',
				},
				':active': {
					backgroundColor: 'var(-epods--color-tag--active)',
					borderColor: 'var(-epods--color-tag--active)',
				},
			};
		}
	} else {
		if (closeable === false) {
			return {
				backgroundColor: 'var(--epods--color-tag-outline-border)',
				color: 'var(--epods--color-white)',
				borderColor: 'var(--epods--color-tag-outline-border)',
			};
		} else {
			return {
				backgroundColor: 'var(--epods--color-tag-outline-border)',
				color: 'var(--epods--color-white)',
				borderColor: 'var(--epods--color-tag-outline-border)',
				':hover': {
					backgroundColor: 'var(--epods-color-tag-default-hover)',
					color: 'var(--epods--color-white)',
					borderColor: 'var(--epods-color-tag-default-hover)',
				},
				':active': {
					backgroundColor: 'var(--epods-color-tag-default',
					color: 'var(--epods--color-white)',
					borderColor: 'var(--epods-color-tag-default)',
				},
			};
		}
	}
};

export const tagBaseStyle = (closeable: boolean | undefined, variant: string | undefined) => {
	return {
		alignItems: 'center',
		borderBottomLeftRadius: 'var(--epods--space-inset-strech-st)',
		borderBottomRightRadius: 'var(--epods--space-inset-strech-st)',
		borderTopRightRadius: 'var(--epods--space-inset-strech-st)',
		borderTopLeftRadius: 'var(--epods--space-inset-strech-st)',
		//   borderTopWidth: "var(--epods--border-width-input)",
		//   borderBottomWidth: "var(--epods--border-width-input)",
		//   borderLeftWidth: "var(--epods--border-width-input)",
		//   borderRightWidth: "var(--epods--border-width-input)",
		borderWidth: 'var(--epods--border-width-input)',
		borderStyle: 'var(--epods--border-style-input)',
		paddingTop: '0px',
		paddingBottom: '0px',
		paddingLeft: '0px',
		paddingRight: '0px',
		...variantStyle(closeable, variant),
	};
};

export const tagWithoutBorder = (closeable: boolean | undefined, variant: string | undefined) => {
	if (variant === 'outlined' && closeable === false) {
		return {
			borderBottomLeftRadius: 'var(--epods--space-inset-strech-st)',
			borderBottomRightRadius: 'var(--epods--space-inset-strech-st)',
			borderTopRightRadius: 'var(--epods--space-inset-strech-st)',
			borderTopLeftRadius: 'var(--epods--space-inset-strech-st)',
			cursor: 'pointer',
			//   borderTopWidth: "0px",
			//   borderBottomWidth: "0px",
			//   borderLeftWidth: "0px",
			//   borderRightWidth: "0px",
			borderWidth: '0px',
			paddingTop: '0px',
			paddingBottom: '0px',
			paddingLeft: '0px',
			paddingRight: '0px',
			backgroundColor: 'var(--epods--color-tag--active)',
			':hover': {
				backgroundColor: 'var(--epods--color-tag-hover)',
			},
			':active': {
				backgroundColor: 'var(--epods--color-tag-active)',
			},
		};
	} else {
		return {
			borderBottomLeftRadius: 'var(--epods--space-inset-strech-st)',
			borderBottomRightRadius: 'var(--epods--space-inset-strech-st)',
			borderTopRightRadius: 'var(--epods--space-inset-strech-st)',
			borderTopLeftRadius: 'var(--epods--space-inset-strech-st)',
			//   borderTopWidth: "0px",
			//   borderBottomWidth: "0px",
			//   borderLeftWidth: "0px",
			//   borderRightWidth: "0px",
			borderWidth: '0px',
			paddingTop: '0px',
			paddingBottom: '0px',
			paddingLeft: '0px',
			paddingRight: '0px',
			backgroundColor: 'var(--epods--color-tag-light)', //"var(--epods--color-tag-outlined)",
			':hover': {
				backgroundColor: 'var(--epods--color-tag-light)', //"var(--epods--color-tag-outlined)"
			},
			':active': {
				backgroundColor: 'var(--epods--color-tag-light)', //"var(--epods--color-tag-outlined)"
			},
		};
	}
};

export const numberStyle = {
	borderBottomLeftRadius: '4px',
	borderBottomRightRadius: '4px',
	borderTopRightRadius: '4px',
	borderTopLeftRadius: '4px',
	paddingTop: 'var(--epods--space-inset-xxs)',
	paddingBottom: 'var(--epods--space-inset-xxs)',
	paddingLeft: 'var(--epods--space-inset-xs)',
	paddingRight: 'var(--epods--space-inset-xs)',
	color: 'var(--epods--color-white)',
	height: 'var(--epods--font-size-h3)',
	minWidth: 'var(--epods--font-size-h4)',
	justifyContent: 'center',
};
export const tagNumberRStyle = {
	...numberStyle,
	backgroundColor: 'var(--epods--color-brand-red)',
};
export const tagNumberGStyle = {
	...numberStyle,
	backgroundColor: 'var(--epods--color-signal-success)',
};

export const tagTextStyle = {
	fontFamily: 'var(--epods--font-secondary-semibold)',
	fontSize: 'var(--epods--font-size-p)',
	marginTop: 'var(--epods--space-inset-xxs)',
	marginBottom: 'var(--epods--space-inset-xxs)',
	marginLeft: 'var(--epods--space-inset-s)',
	marginRight: 'var(--epods--space-inset-s)',
	fontStretch: 'var(--epods--property-normal)',
	fontStyle: 'var(--epods--property-normal)',
	lineHeight: 'var(--epods--line-height-25)',
	letterSpacing: 'var(--epods--property-normal)',
};

export const tagNumTextStyle = {
	fontFamily: 'var(--epods--font-secondary-semibold)',
	fontSize: 'var(--epods--font-size-h6)',
	fontWeight: 'var(--epods--font-width-progress-steps)',
	fontStretch: 'var(--epods--property-normal)',
	fontStyle: 'var(--epods--property-normal)',
	lineHeight: 'var(--epods--line-height-25)',
	letterSpacing: 'var(--epods--property-normal)',
	textAlign: 'var(--epods--property-center)',
	marginTop: '0px',
	marginBottom: '0px',
	marginLeft: '0px',
	marginRight: '0px',
};

export const tagIStyle = {
	width: 'var(--epods--icon-size-small)',
	height: 'var(--epods--icon-size-small)',
	marginTop: 'var(--epods--space-inset-s)',
	marginBottom: 'var(--epods--space-inset-s)',
	marginLeft: 'var(--epods--space-inset-xs)',
	marginRight: 'var(--epods--space-inset-s)',
	paddingTop: '0px',
	paddingBottom: '0px',
	paddingLeft: '0px',
	paddingRight: '0px',
};

export const variantActionStyle = (variant: string | undefined) => {
	if (variant === 'outlined') {
		return {
			backgroundColor: 'var(--epods--color-white)',
			borderColor: 'var(  --epods--color-tag--border)',
			':hover': {
				backgroundColor: 'var(---epods-color-tag-default-action)',
				borderColor: 'var(--epods--color-tree-view-neutral)',
			},
			':active': {
				backgroundColor: 'var(--epods--color-tag-outlined-active)',
				borderColor: 'var(--epods--color-tree-view-neutral)',
				color: 'var(--epods--color-white)',
			},
		};
	} else if (variant === 'light') {
		return {
			backgroundColor: 'var(--epods--color-tag-light)', //"var(--epods--color-tag-outlined)",
			':hover': {
				backgroundColor: 'var(--epods--color-tag-hover)',
				borderColor: 'var(--epods--color-tag-hover)',
			},
			':active': {
				backgroundColor: 'var(--epods--color-tag--active)',
			},
		};
	} else {
		return {
			backgroundColor: 'var(--epods--color-tag-outline-border)',
			color: 'var(--epods--color-white)',
			':hover': {
				backgroundColor: 'var(--epods--color-tag--active)',
				borderColor: 'var(--epods--color-tag--active)',
				color: 'var(--epods--color-white)',
			},
			':active': {
				backgroundColor: 'var(--epods-color-tag-default-active)',
				color: 'var(--epods--color-white)',
			},
		};
	}
};

export const tagActionStyle = (variant: string | undefined) => {
	return {
		height: 'auto',
		width: 'auto',
		alignSelf: 'stretch',
		marginTop: '0px',
		marginBottom: '0px',
		marginLeft: 'calc(0px - var(--epods--space-inset-xs))',
		marginRight: '0px',
		paddingTop: '0px',
		paddingBottom: '0px',
		paddingLeft: 'var(--epods--space-inset-xs)',
		paddingRight: 'var(--epods--space-inset-s)',
		...variantActionStyle(variant),
	};
};
