export const inputBaseStyle = (props: any) => {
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
		borderColor: '#adadad', //'var(--epods--border-color-input)',

		// height: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
		':hover': {
			backgroundColor: '#f2f2f2', // 'var(--epods--color-background-btn-secondary-hover)',
			//marginBottom: '0',
		},

		height:
			props.size === 'compact'
				? 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-xs) + var(--epods--space-inset-xs))'
				: props.size === 'default'
				? 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))'
				: props.size === 'large'
				? 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-m) + var(--epods--space-inset-m))'
				: 'calc(var(--epods--line-height-base-p) + var(--epods--space-inset-s) + var(--epods--space-inset-s))',
	};
};

export const inputBackStyle = {
	//color: "rgba(19, 46, 65, 0.61)",
	backgroundColor: 'transparent', // 'transparent',
	borderTopWidth: '0px',
	borderBottomWidth: '0px',
	borderLeftWidth: '0px',
	borderRighttWidth: '0px',
	fontSize: 'var(--epods--font-size-p)',
	fontColor: 'var(--epods--color-progress-steps)',
	color: 'var(--epods--color-progress-steps)',
	paddingTop: 'calc(var(--epods--space-inset-s) - 1px)',
	paddingBottom: 'calc(var(--epods--space-inset-s) - 2px)',
	':hover': {
		// marginBottom: '0',
	},
};

export const inputStyle = {
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'var(--epods--font-size-p)',
	fontWeight: 'normal' as 'normal',
	lineHeight: 'var(--epods--line-height-base-p)',
	backgroundColor: 'transparent',
	fontColor: 'var(--epods--color-progress-steps)',
	color: 'var(--epods--color-progress-steps)',
};

export const inputSizes = (props: any) => {
	if (!props.iconAfter && !props.iconBefore) {
		return props.size === 'compact'
			? {
					paddingTop: 'var(--epods--space-inset-xs)',
					paddingBottom: 'var(--epods--space-inset-s)',
					paddingLeft: 'var(--epods--space-inset-s)',
					paddingRight: 'var(--epods--space-inset-s)',
			  }
			: props.size === 'default'
			? {
					paddingTop: 'calc(var(--epods--space-inset-s) - 1px)',
					paddingBottom: 'calc(var(--epods--space-inset-s) - 2px)',
					paddingLeft: 'var(--epods--space-inset-m)',
					paddingRight: 'var(--epods--space-inset-m)',
			  }
			: props.size === 'large'
			? {
					paddingTop: 'var(--epods--space-inset-m)',
					paddingRight: 'var(--epods--space-inset-m)',
					paddingBottom: 'var(--epods--space-inset-m)',
					paddingLeftt: 'var(--epods--space-inset-m)',
			  }
			: {
					paddingTop: 'calc(var(--epods--space-inset-s) - 1px)',
					paddingBottom: 'calc(var(--epods--space-inset-s) - 2px)',
					paddingLeft: 'var(--epods--space-inset-m)',
					paddingRight: 'var(--epods--space-inset-m)',
			  };
	} else if (props.iconAfter && !props.iconBefore) {
		return props.size === 'compact'
			? { padding: 'var(--epods--space-inset-xs) 0 var(--epods--space-inset-xs) var(--epods--space-inset-s)' }
			: props.size === 'default'
			? {
					paddingTop: 'calc(var(--epods--space-inset-s) - 1px)',
					paddingBottom: 'calc(var(--epods--space-inset-s) - 2px)',
					paddingRight: '0',
					paddingLeft: 'var(--epods--space-inset-m)',
			  }
			: props.size === 'large'
			? { padding: 'var(--epods--space-inset-m) 0 var(--epods--space-inset-m) var(--epods--space-inset-m)' }
			: {
					paddingTop: 'calc(var(--epods--space-inset-s) - 1px)',
					paddingBottom: 'calc(var(--epods--space-inset-s) - 2px)',
					paddingRight: '0',
					paddingLeft: 'var(--epods--space-inset-m)',
			  };
	} else if (!props.iconAfter && props.iconBefore) {
		return props.size === 'compact'
			? { padding: 'var(--epods--space-inset-xs) var(--epods--space-inset-s) var(--epods--space-inset-xs) 0' }
			: props.size === 'default'
			? {
					paddingTop: 'calc(var(--epods--space-inset-s) - 1px)',
					paddingBottom: 'calc(var(--epods--space-inset-s) - 2px)',
					paddingRight: 'var(--epods--space-inset-m)',
					paddingLeft: '0',
			  }
			: props.size === 'large'
			? {
					paddingTop: 'var(--epods--space-inset-m)',
					paddingRight: 'var(--epods--space-inset-m)',
					paddingBottom: 'var(--epods--space-inset-m)',
					paddingLeft: '0',
			  }
			: {
					paddingTop: 'calc(var(--epods--space-inset-s) - 1px)',
					paddingBottom: 'calc(var(--epods--space-inset-s) - 2px)',
					paddingRight: 'var(--epods--space-inset-m)',
					paddingLeft: '0',
			  };
	} else {
		return props.size === 'compact'
			? { padding: 'var(--epods--space-inset-xs) 0' }
			: props.size === 'default'
			? { padding: 'calc(var(--epods--space-inset-s) - 1px) 0 calc(var(--epods--space-inset-s) - 2px) 0' }
			: props.size === 'large'
			? { padding: 'var(--epods--space-inset-m) 0' }
			: { padding: 'calc(var(--epods--space-inset-s) - 1px) 0 calc(var(--epods--space-inset-s) - 2px) 0' };
	}
};

export const inputError = (props: any) =>
	props.error
		? {
				backgroundColor: 'var(--epods--color-signal-error-background) !important',
				boxShadow: '0 0 0 1px var(--epods--color-signal-error) !important',
				borderTopRightRadius: '4px',
				borderBottomRightRadius: '4px',
				borderTopLeftRadius: '4px',
				borderBottomLeftRadius: '4px',
				borderWidth: '1px !important',
				borderStyle: 'solid !important',
				borderTopColor: 'var(--epods--color-signal-error) !important',
				borderBottomColor: 'var(--epods--color-signal-error) !important',
				borderLeftColor: 'var(--epods--color-signal-error) !important',
				borderRightColor: 'var(--epods--color-signal-error) !important',
		  }
		: {};

export const inputPositive = (props: any) =>
	props.positive
		? {
				backgroundColor: 'var(--epods--color-signal-success-background)',
				boxShadow: '0 0 0px 1px var(--epods--color-signal-success) inset',
				borderWidth: '1px',
				borderStyle: 'solid',
				borderColor: 'var(--epods--color-signal-success)',
		  }
		: {};
