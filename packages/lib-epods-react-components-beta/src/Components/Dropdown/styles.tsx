import { IDummyProps } from './types';

export const dropdownSpacingStyle = () => {
	return {
		marginTop: '0',
		marginBottom: '0',
		marginLeft: '0',
		marginRight: '0',
	};
};

export const dropdownOptionStyle = ($theme: any, $selected: boolean, $isHighlighted: boolean, props: IDummyProps) => {
	return {
		backgroundColor: $selected
			? props.preset == "multi"
				? 'var(--epods--color-white)'
				: 'var(--epods--color-blue-50)'
			: 'var(--epods--color-white)',
		color: 'black',
		border: $isHighlighted ? (props.preset == "multi" ? '1px solid transparent' : '1px solid black') : '1px solid transparent',
		borderRadius: '4px',
		paddingTop: $theme.dropdown.dropdownPaddingTopBottom,
		paddingBottom: $theme.dropdown.dropdownPaddingTopBottom,
		paddingRight: $theme.dropdown.dropdownPaddingLeft,
		paddingLeft: $theme.dropdown.dropdownPaddingLeft,
		marginTop: '0px',
		marginBottom: $theme.dropdown.dropdownPaddingTopBottom,
		marginRight: $theme.dropdown.dropdownPaddingTopBottom,
		marginLeft: $theme.dropdown.dropdownPaddingTopBottom,
	};
};

export const dropdownFontStyles = ($theme: any) => {
	return {
		fontSize: $theme.dropdown.dropdownTextSize,
		lineHeight: $theme.dropdown.dropdownTextHeight,
		fontFamily: 'var(--epods--font-secondary)',
	};
};

export const dropdownInputBadge = (_props: IDummyProps) => {
	if (_props.badge) {
		return {
			display: 'flex',
			justifyContent: _props.multi ? 'space-between' : 'flex-end',
			flexDirection: 'row-reverse',
		};
	} else {
		return {};
	}
};

export const dropdownSizeStyles = (_isMulti: boolean, $theme: any) => {
	return _isMulti
		? {
			minHeight: $theme.dropdown.dropdownHeight,
		}
		: {
			height: $theme.dropdown.dropdownHeight,
		};
};

export const dropdownPaddingStyles = ($theme: any, props: IDummyProps, _isMulti: boolean) => {
	return props.size === 'compact'
		? _isMulti
			? {
				paddingTop: '0',
				paddingBottom: '0',
				lineHeight: 'var(--epods--line-height-base-p)',
			}
			: {
				paddingTop: 'var(--epods--space-inset-xs)',
				paddingBottom: 'var(--epods--space-inset-xs)',
				lineHeight: 'var(--epods--line-height-base-p)',
			}
		: props.size === 'default'
			? _isMulti
				? {
					paddingTop: '0',
					paddingBottom: '0',
					lineHeight: 'var(--epods--line-height-base-p)',
				}
				: {
					paddingTop: 'var(--epods--space-inset-s)',
					paddingBottom: 'var(--epods--space-inset-s)',
					lineHeight: 'var(--epods--line-height-base-p)',
				}
			: props.size === 'large'
				? _isMulti
					? {
						paddingTop: '0',
						paddingBottom: '0',
						lineHeight: 'var(--epods--line-height-base-p)',
					}
					: {
						paddingTop: 'var(--epods--space-inset-m)',
						paddingBottom: 'var(--epods--space-inset-m)',
						lineHeight: 'var(--epods--line-height-base-p)',
					}
				: _isMulti
					? {
						paddingTop: '0',
						paddingBottom: '0',
						lineHeight: 'var(--epods--line-height-base-p)',
					}
					: {
						paddingTop: $theme.dropdown.dropdownPaddingTopBottom,
						paddingBottom: $theme.dropdown.dropdownPaddingTopBottom,
						lineHeight: 'var(--epods--line-height-base-p)',
					};
};

export const dropdownPaddingComboStyles = ($theme: any, props: IDummyProps) => {
	return props.size === 'compact'
		? props.type == 'search'
			? {
				paddingLeft:
					'calc(var(--epods--space-inset-base-l) + var(--epods--space-inset-base-m) + var(--epods--space-inset-base-s))',
			}
			: {
				paddingLeft: 'var(--epods--space-inset-s)',
			}
		: props.size === 'default'
			? props.type == 'search'
				? {
					paddingLeft:
						'calc(var(--epods--space-inset-base-l) + var(--epods--space-inset-base-m) + var(--epods--space-inset-base-s))',
				}
				: {
					paddingLeft: 'var(--epods--space-inset-s)',
				}
			: props.size === 'large'
				? props.type == 'search'
					? {
						paddingLeft:
							'calc(var(--epods--space-inset-base-l) + var(--epods--space-inset-base-m) + var(--epods--space-inset-base-m))',
					}
					: {
						paddingLeft: 'var(--epods--space-inset-m)',
					}
				: props.type == 'search'
					? {
						paddingLeft:
							'calc(var(--epods--space-inset-base-l) + var(--epods--space-inset-base-m) + var(--epods--space-inset-base-s))',
					}
					: {
						paddingLeft: $theme.dropdown.dropdownPaddingLeft,
					};
};

export const dropdownStatusStyle = ($error: boolean, $positive: boolean, $isFocused: boolean, $disabled: boolean) => {
	const focusCrtl = $isFocused
		? {
			backgroundColor: 'var(--epods--color-white)',
			boxShadow: '0 0 0 2px var(--epods--color-focus)',
			borderTopRightRadius: '4px',
			borderBottomRightRadius: '4px',
			borderTopLeftRadius: '4px',
			borderBottomLeftRadius: '4px',
			borderBottomWidth: '1px',
			borderTopWidth: '1px',
			borderRightWidth: '1px',
			borderLeftWidth: '1px',
		} : {};

	const errorCrtl = $error
		? {
			backgroundColor: 'var(--epods--color-deeporange-50)',
			boxShadow: '0 0 0 1px var(--epods--color-deeporange-700) inset',
			borderTopRightRadius: '4px',
			borderBottomRightRadius: '4px',
			borderTopLeftRadius: '4px',
			borderBottomLeftRadius: '4px',
			borderBottomWidth: '1px',
			borderTopWidth: '1px',
			borderRightWidth: '1px',
			borderLeftWidth: '1px',
			borderTopColor: 'var(--epods--color-signal-error)',
			borderBottomColor: 'var(--epods--color-signal-error)',
			borderLeftColor: 'var(--epods--color-signal-error)',
			borderRightColor: 'var(--epods--color-signal-error)',
		} : {};

	const positiveCrtl = $positive
		? {
			backgroundColor: 'var(--epods--color-lightgreen-50)',
			boxShadow: '0 0 0 1px var(--epods--color-lightgreen-700) inset',
			borderTopRightRadius: '4px',
			borderBottomRightRadius: '4px',
			borderTopLeftRadius: '4px',
			borderBottomLeftRadius: '4px',
			borderBottomWidth: '1px',
			borderTopWidth: '1px',
			borderRightWidth: '1px',
			borderLeftWidth: '1px',
			borderTopColor: 'var(--epods--color-signal-success)',
			borderBottomColor: 'var(--epods--color-signal-success)',
			borderLeftColor: 'var(--epods--color-signal-success)',
			borderRightColor: 'var(--epods--color-signal-success)',
		} : {};

	const defaultCrtl =  {
		backgroundColor: 'var(--epods--color-white)',
		borderTopRightRadius: '4px',
		borderBottomRightRadius: '4px',
		borderTopLeftRadius: '4px',
		borderBottomLeftRadius: '4px',
		borderBottomWidth: '1px',
		borderTopWidth: '1px',
		borderRightWidth: '1px',
		borderLeftWidth: '1px',
		borderTopColor: '#CBD0D6',
		borderBottomColor: '#CBD0D6',
		borderLeftColor: '#CBD0D6',
		borderRightColor: '#CBD0D6',
		':hover': {			
			borderTopColor: $disabled ? '#CBD0D6' : 'var(--epods--color-bluegrey-800)',
			borderBottomColor: $disabled ? '#CBD0D6' : 'var(--epods--color-bluegrey-800)',
			borderLeftColor: $disabled ? '#CBD0D6' : 'var(--epods--color-bluegrey-800)',
			borderRightColor: $disabled ? '#CBD0D6' : 'var(--epods--color-bluegrey-800)',
		}
	}

	return {
		...defaultCrtl,
		...positiveCrtl,
		...errorCrtl,
		...focusCrtl
	}
};

export const dossierInputSearchIconContainerStyles = () => {
	return {
		borderRadius: '4px 0 0 4px',
		left: '0px',
		cursor: 'pointer',
		zIndex: 0,
		height:
			'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 2px)',
		padding: '0 var(--epods--space-inset-s)',
		backgroundColor: 'var(--epods--color-primary)',
		color: 'var(--epods--color-white)',
		':hover': {
			backgroundColor: 'var(--epods--color-background-btn-primary-hover)',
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
		':focus': {
			backgroundColor: 'var(--epods--color-primary)',
			outlineColor: 'var(--epods--color-primary)',
			outlineOffset: '0',
			outlineStyle: 'auto',
			outlineWidth: '2px',
		},
	};
};

export const dossierInputDropdownListItemStyles = ($isHighlighted: boolean) => {
	return {
		boxShadow: $isHighlighted
			? '0px 0 0 1px var(--epods--color-bluegrey-800) inset'
			: 'white 0px 0px 0px 2px inset, white 4px 0px 0px 2px inset, white -4px 0px 0px 2px inset',
		paddingLeft: $isHighlighted ? '8px' : '16px',
		marginLeft: $isHighlighted ? '8px' : '0',
		marginRight: $isHighlighted ? '8px' : '0',
		borderRadius: '4px',
	};
};
