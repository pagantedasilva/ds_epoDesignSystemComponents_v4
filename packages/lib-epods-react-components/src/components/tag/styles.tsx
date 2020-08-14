export const tagDefaultStyles = {
	borderTopLeftRadius: 'var(--epods--border-radius-tag)',
	borderTopRightRadius: 'var(--epods--border-radius-tag)',
	borderBottomRightRadius: 'var(--epods--border-radius-tag)',
	borderBottomLeftRadius: 'var(--epods--border-radius-tag)',
};

export const tagOutlinedStyles = {
	borderTopWidth: '1px',
	borderRightWidth: '1px',
	borderBottomWidth: '1px',
	borderLeftWidth: '1px',
};

export const tagActionStyles = {
	paddingTop: '0px',
	paddingRight: '4px',
	paddingLeft: '0px',
	paddingBottom: '0px',
};

// export const variantStyle = (closeable: boolean | undefined, variant: string | undefined) => {
// 	if (variant === 'outlined') {
// 		if (closeable === false) {
// 			return {
// 				backgroundColor: 'var(-epods--color-tag-outline)',
// 				borderColor: 'var(--epods--color-tag-outline-border)',
// 			};
// 		} else {
// 			return {
// 				backgroundColor: 'var(-epods--color-tag-outline)',
// 				borderColor: 'var(--epods--color-tag-outline-border)',

// 				':hover': {
// 					backgroundColor: 'var(--epods--color-tag-hover)',
// 					borderColor: 'var(--epods--color-tag-outline-border)',
// 				},
// 				':active': {
// 					backgroundColor: 'var(--epods--color-tag-active)',
// 					borderColor: 'var(--epods--color-tag-outline-border)',
// 				},
// 			};
// 		}
// 	}
// 	if (variant === 'light') {
// 		if (closeable === false) {
// 			return {
// 				backgroundColor: 'var(--epods--color-tag-light)',
// 				borderColor: 'var(---epods--color-tag-light)',
// 			};
// 		} else {
// 			return {
// 				backgroundColor: 'var(--epods--color-tag-light)',
// 				borderColor: 'var(---epods--color-tag-light)',
// 				':hover': {
// 					backgroundColor: 'var(--epods--color-tag-hover)',
// 					borderColor: 'var(---epods--color-tag-hover)',
// 				},
// 				':active': {
// 					backgroundColor: 'var(-epods--color-tag--active)',
// 					borderColor: 'var(-epods--color-tag--active)',
// 				},
// 			};
// 		}
// 	} else {
// 		if (closeable === false) {
// 			return {
// 				backgroundColor: 'var(--epods--color-tag-outline-border)',
// 				color: 'var(--epods--color-white)',
// 				borderColor: 'var(--epods--color-tag-outline-border)',
// 			};
// 		} else {
// 			return {
// 				backgroundColor: 'var(--epods--color-tag-default)',
// 				color: 'var(--epods--color-white)',
// 				borderColor: 'var(--epods--color-tag-outline-border)',
// 				':hover': {
// 					backgroundColor: 'var(--epods-color-tag-default-hover)',
// 					color: 'var(--epods--color-white)',
// 					borderColor: 'var(--epods-color-tag-default-hover)',
// 				},
// 				':active': {
// 					backgroundColor: 'var(--epods-color-tag-default',
// 					color: 'var(--epods--color-white)',
// 					borderColor: 'var(--epods-color-tag-default)',
// 				},
// 			};
// 		}
// 	}
// };

// export const tagBaseStyle = (closeable: boolean | undefined, variant: string | undefined) => {
// 	return {
// 		// // borderWidth: '0',
// 		// alignItems: 'center',
// 		// justifyContent: 'center',
// 		borderBottomLeftRadius: 'var(--epods--border-radius-tag)',
// 		borderBottomRightRadius: 'var(--epods--border-radius-tag)',
// 		borderTopRightRadius: 'var(--epods--border-radius-tag)',
// 		borderTopLeftRadius: 'var(--epods--border-radius-tag)',
// 		// borderWidth: 'var(--epods--border-width-input)',
// 		borderStyle: 'var(--epods--border-style-input)',
// 		// paddingTop: 'var(--epods--space-inset-base-xxs)',
// 		// paddingBottom: 'var(--epods--space-inset-base-xxs)',
// 		// paddingLeft: 'var(--epods--space-inset-base-s)',
// 		// paddingRight: 'var(--epods--space-inset-base-s)',
// 		...variantStyle(closeable, variant),
// 	};
// };

// export const tagWithoutBorder = (closeable: boolean | undefined, variant: string | undefined) => {
// 	if (variant === 'outlined' && closeable === false) {
// 		return {
// 			borderBottomLeftRadius: 'var(--epods--border-radius-tag)',
// 			borderBottomRightRadius: 'var(--epods--border-radius-tag)',
// 			borderTopRightRadius: 'var(--epods--border-radius-tag)',
// 			borderTopLeftRadius: 'var(--epods--border-radius-tag)',
// 			cursor: 'pointer',
// 			borderTopWidth: '1px',
// 			borderTopRightWidth: '1px',
// 			borderLeftWidth: '1px',
// 			borderBottomWidth: '1px',
// 			// paddingTop: '0px',
// 			// paddingBottom: '0px',
// 			// paddingLeft: '0px',
// 			// paddingRight: '0px',
// 			backgroundColor: 'var(--epods--color-tag--active)',
// 			':hover': {
// 				backgroundColor: 'var(--epods--color-tag-hover)',
// 			},
// 			':active': {
// 				backgroundColor: 'var(--epods--color-tag-active)',
// 			},
// 		};
// 	} else {
// 		return {
// 			borderBottomLeftRadius: 'var(--epods--border-radius-tag)',
// 			borderBottomRightRadius: 'var(--epods--border-radius-tag)',
// 			borderTopRightRadius: 'var(--epods--border-radius-tag)',
// 			borderTopLeftRadius: 'var(--epods--border-radius-tag)',
// 			borderWidth: '0px',
// 			// paddingTop: '0px',
// 			// paddingBottom: '0px',
// 			// paddingLeft: '0px',
// 			// paddingRight: '0px',
// 			backgroundColor: 'var(--epods--color-tag-light)',
// 			':hover': {
// 				backgroundColor: 'var(--epods--color-tag-light)',
// 			},
// 			':active': {
// 				backgroundColor: 'var(--epods--color-tag-light)',
// 			},
// 		};
// 	}
// };

// export const badgeStyle = {
// 	borderBottomLeftRadius: '4px',
// 	borderBottomRightRadius: '4px',
// 	borderTopRightRadius: '4px',
// 	borderTopLeftRadius: '4px',
// 	// paddingTop: 'var(--epods--space-inset-xxs)',
// 	// paddingBottom: 'var(--epods--space-inset-xxs)',
// 	// paddingLeft: 'var(--epods--space-inset-xs)',
// 	// paddingRight: 'var(--epods--space-inset-xs)',
// 	color: 'var(--epods--color-white)',
// 	// height: 'var(--epods--font-size-h3)',
// 	// minWidth: 'var(--epods--font-size-h4)',
// 	// justifyContent: 'center',
// };
// export const tagBadgeRStyle = {
// 	...badgeStyle,
// 	backgroundColor: 'var(--epods--color-brand-red)',
// };
// export const tagBadgeGStyle = {
// 	...badgeStyle,
// 	backgroundColor: 'var(--epods--color-signal-success)',
// };

// export const tagTextStyle = {
// 	fontFamily: 'var(--epods--font-secondary-semibold)',
// 	fontSize: 'var(--epods--font-size-p)',
// 	// marginTop: 'var(--epods--space-inset-xxs)',
// 	// marginBottom: 'var(--epods--space-inset-xxs)',
// 	// marginLeft: 'var(--epods--space-inset-s)',
// 	// marginRight: 'var(--epods--space-inset-s)',
// 	// fontStretch: 'var(--epods--property-normal)',
// 	fontStyle: 'var(--epods--property-normal)',
// 	// lineHeight: 'var(--epods--line-height-25)',
// 	letterSpacing: 'var(--epods--property-normal)',
// };

// export const tagBadgeTextStyle = {
// 	fontFamily: 'var(--epods--font-secondary-semibold)',
// 	fontSize: 'var(--epods--font-size-h6)',
// 	// fontWeight: 'var(--epods--font-width-progress-steps)',
// 	// fontStretch: 'var(--epods--property-normal)',
// 	fontStyle: 'var(--epods--property-normal)',
// 	// lineHeight: '24px',
// 	letterSpacing: 'var(--epods--property-normal)',
// 	// textAlign: 'var(--epods--property-center)',
// 	// marginTop: '0px',
// 	// marginBottom: '0px',
// 	// marginLeft: '0px',
// 	// marginRight: '0px',
// };

// export const tagIStyle = {
// 	// width: 'var(--epods--icon-size-small)',
// 	// height: 'var(--epods--icon-size-small)',
// 	// marginTop: 'var(--epods--space-inset-s)',
// 	// marginBottom: 'var(--epods--space-inset-s)',
// 	// marginLeft: 'var(--epods--space-inset-xs)',
// 	// marginRight: 'var(--epods--space-inset-s)',
// 	// paddingTop: '0px',
// 	// paddingBottom: '0px',
// 	// paddingLeft: '0px',
// 	// paddingRight: '0px',
// };

// export const variantActionStyle = (variant: string | undefined) => {
// 	if (variant === 'outlined') {
// 		return {
// 			backgroundColor: 'var(--epods--color-white)',
// 			borderColor: 'var(  --epods--color-tag--border)',
// 			':hover': {
// 				backgroundColor: 'var(---epods-color-tag-default-action)',
// 				borderColor: 'var(--epods--color-tree-view-neutral)',
// 			},
// 			':active': {
// 				backgroundColor: 'var(--epods--color-tag-outlined-active)',
// 				borderColor: 'var(--epods--color-tree-view-neutral)',
// 				color: 'var(--epods--color-white)',
// 			},
// 		};
// 	} else if (variant === 'light') {
// 		return {
// 			backgroundColor: 'var(--epods--color-tag-light)',
// 			':hover': {
// 				backgroundColor: 'var(--epods--color-tag-hover)',
// 				borderColor: 'var(--epods--color-tag-hover)',
// 			},
// 			':active': {
// 				backgroundColor: 'var(--epods--color-tag--active)',
// 			},
// 		};
// 	} else {
// 		return {
// 			backgroundColor: 'var(--epods--color-tag-outline-border)',
// 			color: 'var(--epods--color-white)',
// 			':hover': {
// 				backgroundColor: 'var(--epods--color-tag--active)',
// 				borderColor: 'var(--epods--color-tag--active)',
// 				color: 'var(--epods--color-white)',
// 			},
// 			':active': {
// 				backgroundColor: 'var(--epods-color-tag-default-active)',
// 				color: 'var(--epods--color-white)',
// 			},
// 		};
// 	}
// };

// export const tagActionStyle = (variant: string | undefined) => {
// 	return {
// 		borderBottomLeftRadius: '0',
// 		borderBottomRightRadius: 'calc(var(--epods--space-inset-strech-st) - 1px)',
// 		borderTopRightRadius: 'calc(var(--epods--space-inset-strech-st) - 1px)',
// 		borderTopLeftRadius: '0',
// 		color: 'var(--epods--color-white)',
// 		...variantActionStyle(variant),
// 	};
// };

// export const tagOverrideDropdown = (props: any) => {
// 	return {
// 		Root: {
// 			style: {
// 				borderBottomLeftRadius: 'var(--epods--space-inset-strech-st)',
// 				borderBottomRightRadius: 'var(--epods--space-inset-strech-st)',
// 				borderTopRightRadius: 'var(--epods--space-inset-strech-st)',
// 				borderTopLeftRadius: 'var(--epods--space-inset-strech-st)',
// 				borderWidth: '0',
// 				color: 'var(--epods--color-white)',
// 				backgroundColor: 'var(--epods--color-tag-default)',
// 				display: props.multi && props.searchable ? 'none' : 'inherit',
// 			},
// 		},
// 		Action: {
// 			style: {
// 				borderBottomLeftRadius: '0',
// 				borderBottomRightRadius: 'calc(var(--epods--space-inset-strech-st) - 1px)',
// 				borderTopRightRadius: 'calc(var(--epods--space-inset-strech-st) - 1px)',
// 				borderTopLeftRadius: '0',
// 				paddingRight: '10px',
// 				color: 'var(--epods--color-white)',
// 				':hover': {
// 					backgroundColor: 'var(--epods--color-tag-default-hover)',
// 					color: 'var(--epods--color-white)',
// 				},
// 				':focus': {
// 					backgroundColor: 'var(--epods-color-tag-default-active)',
// 				},
// 			},
// 		},
// 		Text: {
// 			style: {
// 				fontFamily: 'var(--epods--font-secondary-semibold)',
// 				fontSize: 'var(--epods--font-size-h6)',
// 				fontWeight: 'var(--epods--font-width-progress-steps)',
// 				fontStretch: 'var(--epods--property-normal)',
// 				fontStyle: 'var(--epods--property-normal)',
// 				lineHeight: 'var(--epods--line-height-25)',
// 			},
// 		},
// 		ActionIcon: {
// 			style: {
// 				transform: 'scale(1.2)',
// 			},
// 		},
// 	};
// };
