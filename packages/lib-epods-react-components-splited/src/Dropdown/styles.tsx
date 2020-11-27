import { IDummyProps } from './types';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const dropdownSpacingStyle = (_props: IDummyProps) => {
	return {
		marginTop: '0',
		marginBottom: '0',
		marginLeft: '0',
		marginRight: '0',
	};
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const dropdownFontStyles = (_props: IDummyProps) => {
	return {
		fontSize: 'var(--epods--font-size-p)',
		fontFamily: 'var(--epods--font-secondary)',
	};
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const dropdownInputBadge = (_props: IDummyProps) => {
	if (_props.badge) {
		return {
			display: 'flex',
			justifyContent: 'flex-end',
		};
	} else {
		return {};
	}
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const dropdownSizeStyles = (props: any, _isMulti: any) => {
	return props.size === 'compact'
		? _isMulti
			? {
					minHeight:
						'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-xs) + var(--epods--space-inset-xs))',
			  }
			: {
					height:
						'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-xs) + var(--epods--space-inset-xs))',
			  }
		: props.size === 'default'
		? _isMulti
			? {
					minHeight:
						'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 2px)',
			  }
			: {
					height:
						'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 2px)',
			  }
		: props.size === 'large'
		? _isMulti
			? {
					minHeight:
						'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-m) + var(--epods--space-inset-m))',
			  }
			: {
					height:
						'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-m) + var(--epods--space-inset-m))',
			  }
		: _isMulti
		? {
				minHeight:
					'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 2px)',
		  }
		: {
				height:
					'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 2px)',
		  };
};

export const dropdownPaddingStyles = (props: any, _isMulti: any) => {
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
				paddingTop: 'var(--epods--space-inset-s)',
				paddingBottom: 'var(--epods--space-inset-s)',
				lineHeight: 'var(--epods--line-height-base-p)',
		  };
};

export const dropdownPaddingComboStyles = (props: any) => {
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
				paddingLeft: 'var(--epods--space-inset-s)',
		  };
};

export const dropdownStatusStyle = ($error: boolean, $positive: boolean, $isFocused: boolean) => {
	return $isFocused
		? {
				backgroundColor: 'var(--epods--color-white)',
				boxShadow: '0 0 0 1px var(--epods--color-focus) inset',
				borderTopRightRadius: '4px',
				borderBottomRightRadius: '4px',
				borderTopLeftRadius: '4px',
				borderBottomLeftRadius: '4px',
				borderBottomWidth: '1px',
				borderTopWidth: '1px',
				borderRightWidth: '1px',
				borderLeftWidth: '1px',
				//borderStyle: 'solid',
				borderTopColor: 'var(--epods--color-focus)',
				borderBottomColor: 'var(--epods--color-focus)',
				borderLeftColor: 'var(--epods--color-focus)',
				borderRightColor: 'var(--epods--color-focus)',
				':hover': {
					backgroundColor: '#f2f2f2',
					borderColor: 'var(--epods--color-focus)',
				},
		  }
		: $error
		? {
				backgroundColor: 'var(--epods--color-signal-error-background)',
				boxShadow: '0 0 0 1px var(--epods--color-signal-error) inset',
				borderTopRightRadius: '4px',
				borderBottomRightRadius: '4px',
				borderTopLeftRadius: '4px',
				borderBottomLeftRadius: '4px',
				borderBottomWidth: '1px',
				borderTopWidth: '1px',
				borderRightWidth: '1px',
				borderLeftWidth: '1px',
				//borderStyle: 'solid',
				borderTopColor: 'var(--epods--color-signal-error)',
				borderBottomColor: 'var(--epods--color-signal-error)',
				borderLeftColor: 'var(--epods--color-signal-error)',
				borderRightColor: 'var(--epods--color-signal-error)',
				':hover': {
					backgroundColor: 'var(--epods--color-signal-error-background-hover)',
					borderColor: 'var(--epods--color-signal-error)',
				},
		  }
		: $positive
		? {
				backgroundColor: 'var(--epods--color-signal-success-background)',
				boxShadow: '0 0 0 1px var(--epods--color-signal-success) inset',
				borderTopRightRadius: '4px',
				borderBottomRightRadius: '4px',
				borderTopLeftRadius: '4px',
				borderBottomLeftRadius: '4px',
				borderBottomWidth: '1px',
				borderTopWidth: '1px',
				borderRightWidth: '1px',
				borderLeftWidth: '1px',
				//borderStyle: 'solid',
				borderTopColor: 'var(--epods--color-signal-success)',
				borderBottomColor: 'var(--epods--color-signal-success)',
				borderLeftColor: 'var(--epods--color-signal-success)',
				borderRightColor: 'var(--epods--color-signal-success)',
				':hover': {
					backgroundColor: 'var(--epods--color-signal-success-background-hover)',
					borderColor: 'var(--epods--color-signal-success)',
				},
		  }
		: {
				backgroundColor: 'var(--epods--color-white)',
				// boxShadow: '0 0 0 1px var(--epods--color-white) inset',
				borderTopRightRadius: '4px',
				borderBottomRightRadius: '4px',
				borderTopLeftRadius: '4px',
				borderBottomLeftRadius: '4px',
				borderBottomWidth: '1px',
				borderTopWidth: '1px',
				borderRightWidth: '1px',
				borderLeftWidth: '1px',
				//borderStyle: 'solid',
				borderTopColor: '#CBD0D6',
				borderBottomColor: '#CBD0D6',
				borderLeftColor: '#CBD0D6',
				borderRightColor: '#CBD0D6',
				':hover': {
					backgroundColor: '#fff',
					borderColor: '#404955',
				},
		  };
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
		width: 'auto',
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
		backgroundColor: 'white',
		boxShadow: $isHighlighted
			? '0px 0 0 2px var(--epods--color-signal-info-stroke) inset'
			: 'white 0px 0px 0px 2px inset, white 4px 0px 0px 2px inset, white -4px 0px 0px 2px inset',
		paddingLeft: $isHighlighted ? '8px' : '16px',
		marginLeft: $isHighlighted ? '8px' : '0',
		marginRight: $isHighlighted ? '8px' : '0',
		borderRadius: '4px',
	};
};
