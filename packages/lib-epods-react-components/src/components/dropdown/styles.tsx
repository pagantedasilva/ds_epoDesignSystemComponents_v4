import { IDummyProps } from './types';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const dropdownSpacingStyle = (_props: IDummyProps) => {
	return {
		marginTop: 'var(--epods--space-inset-s)',
		marginBottom: 'var(--epods--space-inset-s)',
		marginLeft: '0',
		marginRight: 'var(--epods--space-inset-s)',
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
						'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
			  }
			: {
					height:
						'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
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
					'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
		  }
		: {
				height:
					'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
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
				boxShadow: '0 0 0 1px var(--epods--color-signal-info) inset',
				borderTopRightRadius: '4px',
				borderBottomRightRadius: '4px',
				borderTopLeftRadius: '4px',
				borderBottomLeftRadius: '4px',
				borderWidth: '1px',
				borderStyle: 'solid',
				borderTopColor: 'var(--epods--color-signal-info)',
				borderBottomColor: 'var(--epods--color-signal-info)',
				borderLeftColor: 'var(--epods--color-signal-info)',
				borderRightColor: 'var(--epods--color-signal-info)',
				':hover': {
					backgroundColor: '#f2f2f2',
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
				borderWidth: '1px',
				borderStyle: 'solid',
				borderTopColor: 'var(--epods--color-signal-error)',
				borderBottomColor: 'var(--epods--color-signal-error)',
				borderLeftColor: 'var(--epods--color-signal-error)',
				borderRightColor: 'var(--epods--color-signal-error)',
				':hover': {
					backgroundColor: 'var(--epods--color-signal-error-background-hover)',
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
				borderWidth: '1px',
				borderStyle: 'solid',
				borderTopColor: 'var(--epods--color-signal-success)',
				borderBottomColor: 'var(--epods--color-signal-success)',
				borderLeftColor: 'var(--epods--color-signal-success)',
				borderRightColor: 'var(--epods--color-signal-success)',
				':hover': {
					backgroundColor: 'var(--epods--color-signal-success-background-hover)',
				},
		  }
		: {
				backgroundColor: 'var(--epods--color-white)',
				// boxShadow: '0 0 0 1px var(--epods--color-white) inset',
				borderTopRightRadius: '4px',
				borderBottomRightRadius: '4px',
				borderTopLeftRadius: '4px',
				borderBottomLeftRadius: '4px',
				borderWidth: '1px',
				borderStyle: 'solid',
				borderTopColor: 'rgb(173, 173, 173)',
				borderBottomColor: 'rgb(173, 173, 173)',
				borderLeftColor: 'rgb(173, 173, 173)',
				borderRightColor: 'rgb(173, 173, 173)',
				':hover': {
					backgroundColor: '#f2f2f2',
				},
		  };
};

export const dossierInputSearchIconContainerStyles = () => {
	return {
		borderRadius: '4px 0 0 4px',
		left: '0px',
		cursor: 'pointer',
		zIndex: 0,
		height: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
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
			? 'white 0px 0px 0px 2px inset, white 4px 0px 0px 2px inset, white -4px 0px 0px 2px inset, 0px 0 0 4px var(--epods--color-signal-info-stroke) inset, 4px 0 0 4px var(--epods--color-signal-info-stroke) inset, -4px 0 0 4px var(--epods--color-signal-info-stroke) inset'
			: 'white 0px 0px 0px 2px inset, white 4px 0px 0px 2px inset, white -4px 0px 0px 2px inset',
		borderRadius: '4px',
	};
};
