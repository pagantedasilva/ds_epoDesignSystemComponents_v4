const dossierInputControlContainerStatusStyles = ($error: boolean, $positive: boolean, $isFocused: boolean) => {
	return $isFocused
		? {
				backgroundColor: 'var(--epods--color-signal-info-background)',
				boxShadow: '0 0 0 1px var(--epods--color-signal-info) inset',
				borderTopColor: 'var(--epods--color-signal-info)',
				borderBottomColor: 'var(--epods--color-signal-info)',
				borderLeftColor: 'var(--epods--color-signal-info)',
				borderRightColor: 'var(--epods--color-signal-info)',
				':hover': {
					backgroundColor: 'var(--epods--color-signal-info-background-hover)',
					marginBottom: '0',
				},
		  }
		: $error
		? {
				backgroundColor: 'var(--epods--color-signal-error-background)',
				boxShadow: '0 0 0 1px var(--epods--color-signal-error) inset',
				borderTopColor: 'var(--epods--color-signal-error)',
				borderBottomColor: 'var(--epods--color-signal-error)',
				borderLeftColor: 'var(--epods--color-signal-error)',
				borderRightColor: 'var(--epods--color-signal-error)',
				':hover': {
					backgroundColor: 'var(--epods--color-signal-error-background-hover)',
					marginBottom: '0',
				},
		  }
		: $positive
		? {
				backgroundColor: 'var(--epods--color-signal-success-background)',
				boxShadow: '0 0 0 1px var(--epods--color-signal-success) inset',
				borderTopColor: 'var(--epods--color-signal-success)',
				borderBottomColor: 'var(--epods--color-signal-success)',
				borderLeftColor: 'var(--epods--color-signal-success)',
				borderRightColor: 'var(--epods--color-signal-success)',
				':hover': {
					backgroundColor: 'var(--epods--color-signal-success-background-hover)',
					marginBottom: '0',
				},
		  }
		: {
				backgroundColor: 'var(--epods--color-white)',
				boxShadow: 'none',
				borderTopColor: 'var(--epods--border-color)',
				borderBottomColor: 'var(--epods--border-color)',
				borderLeftColor: 'var(--epods--border-color)',
				borderRightColor: 'var(--epods--border-color)',
				':hover': {
					backgroundColor: '#f2f2f2',
					marginBottom: '0',
				},
		  };
};

export const dossierInputControlContainerStyles = ($error: boolean, $positive: boolean, $isFocused: boolean) => {
	return {
		...dossierInputControlContainerStatusStyles($error, $positive, $isFocused),
		borderTopRightRadius: '0',
		borderBottomRightRadius: '0',
		borderTopLeftRadius: 'var(--epods--border-radius)',
		borderBottomLeftRadius: 'var(--epods--border-radius)',
		borderWidth: 'var(--epods--border-width)',
		borderStyle: 'solid', // TODO: 'var(--epods--border-style)',
		height:
			'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 2px)',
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

export const dossierInputPlaceholderStyles = () => {
	return {
		position: 'absolute' as const,
	};
};

export const dossierInputValueContainerStyles = () => {
	return {
		paddingLeft: '64px',
		paddingBottom: '8px',
		paddingTop: '8px',
		fontSize: 'var(--epods--font-size-p)',
	};
};

export const dossierInputDropdownListItemStyles = ($isHighlighted: boolean) => {
	return {
		backgroundColor: $isHighlighted ? 'var(--epods--color-signal-info-stroke)' : 'inherit',
		boxShadow: 'white 0px 0px 0px 2px inset, white 4px 0px 0px 2px inset, white -4px 0px 0px 2px inset',
		borderRadius: '4px',
	};
};

export const dossierInputRootStyles = () => {
	return {
		display: 'inline-block',
		width: '400px',
	};
};
