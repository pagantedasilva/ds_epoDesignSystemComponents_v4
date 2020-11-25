export const inputBaseStyle = (props: any, isFocused: boolean) => {
	return {
		fontFamily: 'var(--epods--font-secondary)',
		fontSize: 'var(--epods--font-size-p)',
		backgroundColor: 'var(--epods--color-white)',
		fontWeight: 'normal' as 'normal',
		lineHeight: 'var(--epods--line-height-base-p)',
		fontColor: 'var(--epods--color-progress-steps)',
		color: 'var(--epods--color-progress-steps)',
		borderTopRightRadius: 'var(--epods--space-inset-base-xs)',
		borderBottomRightRadius: 'var(--epods--space-inset-base-xs)',
		borderTopLeftRadius: 'var(--epods--space-inset-base-xs)',
		borderBottomLeftRadius: 'var(--epods--space-inset-base-xs)',
		borderWidth: '1px',
		borderStyle: 'solid',
		borderColor: '#CBD0D6', //TODO: check all form components: 'var(--epods--border-color-input)',
		':hover': {
			backgroundColor: 'var(--epods--color-white)',
			borderColor: isFocused ? 'var(--epods--color-focus)' : '#404955', // TODO: New color , waiting for variables definition
		},

		height:
			props.size === 'compact'
				? 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-xs) + var(--epods--space-inset-xs))'
				: props.size === 'default'
				? 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 2px)'
				: props.size === 'large'
				? 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-m) + var(--epods--space-inset-m))'
				: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s) - 2px)',
	};
};

export const inputBackStyle = {
	backgroundColor: 'transparent',
	borderTopWidth: '0px',
	borderBottomWidth: '0px',
	borderLeftWidth: '0px',
	borderRighttWidth: '0px',
	fontSize: 'var(--epods--font-size-p)',
	fontColor: 'var(--epods--color-progress-steps)',
	color: 'var(--epods--color-progress-steps)',
	paddingTop: 'calc(var(--epods--space-inset-s) - 1px)',
	paddingBottom: 'calc(var(--epods--space-inset-s) - 2px)',
};

export const inputStyle = {
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'var(--epods--font-size-p)',
	fontWeight: 'normal' as 'normal',
	lineHeight: 'var(--epods--line-height-base-p)',
	backgroundColor: 'transparent',
	fontColor: 'var(--epods--color-progress-steps)',
	color: 'var(--epods--color-progress-steps)',
	height: '100%',
};

export const inputSizes = (props: any) => {
	let paddingLeft = '0';
	let paddingRight = '0';
	let paddingTop = '0';
	let paddingBottom = '0';

	switch (props.size) {
		case 'compact':
			paddingTop = 'var(--epods--space-inset-xs)';
			paddingBottom = 'var(--epods--space-inset-xs)';
			paddingLeft = 'var(--epods--space-inset-s)';
			paddingRight = 'var(--epods--space-inset-s)';
			break;

		case 'large':
			paddingTop = 'var(--epods--space-inset-m)';
			paddingBottom = 'var(--epods--space-inset-m)';
			paddingLeft = 'var(--epods--space-inset-m)';
			paddingRight = 'var(--epods--space-inset-m)';
			break;

		default:
			paddingTop = 'calc(var(--epods--space-inset-s) - 1px)';
			paddingBottom = 'calc(var(--epods--space-inset-s) - 2px)';
			paddingLeft = 'var(--epods--space-inset-m)';
			paddingRight = 'var(--epods--space-inset-m)';
			break;
	}

	if (props.iconAfter) {
		paddingRight = '0';
	}

	if (props.iconBefore) {
		paddingLeft = '0';
	}

	return { paddingTop, paddingBottom, paddingLeft, paddingRight };
};

export const RootFocusStyles = {
	boxShadow: '0 0 0 1px var(--epods--color-focus) inset',
	borderTopColor: 'var(--epods--color-focus)',
	borderBottomColor: 'var(--epods--color-focus)',
	borderLeftColor: 'var(--epods--color-focus)',
	borderRightColor: 'var(--epods--color-focus)',
	':hover': {
		borderColor: 'var(--epods--color-focus)',
	},
};

export const RootErrorStyles = {
	backgroundColor: 'var(--epods--color-signal-error-background)',
	boxShadow: '0 0 0 1px var(--epods--color-signal-error) inset',
	borderTopWidth: '1px',
	borderBottomWidth: '1px',
	borderLeftWidth: '1px',
	borderRighttWidth: '1px',
	borderStyle: 'solid',
	borderTopColor: 'var(--epods--color-signal-error)',
	borderBottomColor: 'var(--epods--color-signal-error)',
	borderLeftColor: 'var(--epods--color-signal-error)',
	borderRightColor: 'var(--epods--color-signal-error)',
	':hover': {
		backgroundColor: 'rgba(221, 101, 75, 0.15)',
		borderColor: 'var(--epods--color-signal-error)',
	},
};

export const RootPositiveStyles = {
	backgroundColor: 'var(--epods--color-signal-success-background)',
	boxShadow: '0 0 0 1px var(--epods--color-signal-success) inset',
	borderTopColor: 'var(--epods--color-signal-success)',
	borderBottomColor: 'var(--epods--color-signal-success)',
	borderLeftColor: 'var(--epods--color-signal-success)',
	borderRightColor: 'var(--epods--color-signal-success)',
	':hover': {
		borderColor: 'var(--epods--color-signal-success)',
	},
};

export const RootReadonlyStyles = {
	backgroundColor: '#F3F5F7',
	boxShadow: '0 0 0 0 transparent inset',
	borderTopColor: '#CBD0D6',
	borderBottomColor: '#CBD0D6',
	borderLeftColor: '#CBD0D6',
	borderRightColor: '#CBD0D6',
	':hover': {
		backgroundColor: '#F3F5F7',
		borderColor: '#CBD0D6', // TODO: New color , waiting for variables definition
	},
};

export const RootDisabledStyles = {
	backgroundColor: '#fff',
	boxShadow: '0 0 0 0 transparent inset',
	borderTopColor: '#CBD0D6',
	borderBottomColor: '#CBD0D6',
	borderLeftColor: '#CBD0D6',
	borderRightColor: '#CBD0D6',
	':hover': {
		backgroundColor: '#fff',
		borderColor: '#CBD0D6', // TODO: New color , waiting for variables definition
	},
};

export const ForceRemoveBorders = {
	boxShadow: 'none !important',
	borderTopWidth: '0 !important',
	borderBottomWidth: '0 !important',
	borderRightWidth: '0 !important',
	borderLeftWidth: '0 !important',
};

export const RemovePaddings = {
	paddingTop: '0px',
	paddingBottom: '0px',
	paddingLeft: '0px',
	paddingRight: '0px',
};

export const IconsInputStyles = {
	color: '#5E7C8F !important', // TODO: REVIEW, use color property of icon? is it really neccessary?
	paddingLeft: 'var(--epods--space-inset-s)',
	paddingRight: 'var(--epods--space-inset-s)',
	alignItems: 'center',
	display: 'flex',
};
