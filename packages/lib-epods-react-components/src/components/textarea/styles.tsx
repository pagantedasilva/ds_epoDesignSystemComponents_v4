import { IDummyProps } from './types';

export const dropdownSpacingStyle = (props: IDummyProps) => {
	return {
		marginTop: props.space ? '0' : 'var(--epods--space-inset-s)',
		marginBottom: props.space ? '0' : 'var(--epods--space-inset-s)',
		marginLeft: props.space ? '0' : 'var(--epods--space-inset-s)',
		marginRight: props.space ? '0' : 'var(--epods--space-inset-s)',
	};
};

export const dropdownFontStyles = (_props: IDummyProps) => {
	return {
		fontSize: 'var(--epods--font-size-p)',
		fontFamily: 'var(--epods--font-secondary)',
	};
};

export const dropdownSizeStyles = (props: any) => {
	return props.size === 'compact'
		? {
				height:
					'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-xs) + var(--epods--space-inset-xs))',
		  }
		: props.size === 'default'
		? {
				height:
					'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
		  }
		: props.size === 'large'
		? {
				height:
					'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-m) + var(--epods--space-inset-m))',
		  }
		: {
				height:
					'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
		  };
};

export const dropdownPaddingStyles = (props: any) => {
	return props.size === 'compact'
		? {
				paddingTop: 'var(--epods--space-inset-xs)',
				paddingBottom: 'var(--epods--space-inset-xs)',
				lineHeight: 'var(--epods--line-height-base-p)',
		  }
		: props.size === 'default'
		? {
				paddingTop: 'var(--epods--space-inset-s)',
				paddingBottom: 'var(--epods--space-inset-s)',
				lineHeight: 'var(--epods--line-height-base-p)',
		  }
		: props.size === 'large'
		? {
				paddingTop: 'var(--epods--space-inset-m)',
				paddingBottom: 'var(--epods--space-inset-m)',
				lineHeight: 'var(--epods--line-height-base-p)',
		  }
		: {
				paddingTop: 'var(--epods--space-inset-s)',
				paddingBottom: 'var(--epods--space-inset-s)',
				lineHeight: 'var(--epods--line-height-base-p)',
		  };
};

export const dropdownStatusStyle = ($error: boolean, $positive: boolean, $isFocused: boolean) => {
	return $isFocused
		? {
				backgroundColor: 'var(--epods--color-signal-info-background)',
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
					backgroundColor: 'var(--epods--color-signal-info-background-hover)',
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
