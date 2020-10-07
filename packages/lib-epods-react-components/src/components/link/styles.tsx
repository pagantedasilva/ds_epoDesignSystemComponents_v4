export const linkBaseStyle = (props: any) => {
	return {
		fontFamily: props.bold ? 'var(--epods--font-secondary-semibold)' : 'var(--epods--font-secondary)',
		textDecoration: props.removeUnderline ? 'none' : 'inherit',
		fontSize: 'var(--epods--font-size-p)',
		lineSize: 'var(--epods--line-height-h3)',
		color: 'var(--epods--color-link)',
		':hover': {
			lineSize: 'var(--epods--line-height-breadcrumbs)',
			cursor: 'pointer',
			color: 'var(--epods--color-background-btn-primary-active)',
			textDecoration: 'underline',
		},
		':visited': {
			color: 'var(--epods--color-link)',
			':hover': {
				cursor: 'var(--epods--property-pointer)',
				color: 'var(--epods--color-background-btn-primary-active)',
				textDecoration: 'underline',
			},
		},
		outlineColor: 'var(--epods--color-focus) !important',
	};
};

export const linkBaseStyleDisabled = {
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'var(--epods--font-size-p)',
	lineSize: 'var(--epods--line-height-h3)',
	color: 'var(--epods--color-btn-primary-disabled)',
	pointerEvents: 'none',
	':hover': {
		lineSize: 'var(--epods--line-height-breadcrumbs)',
		cursor: 'default',
		color: 'var(--epods--color-btn-primary-disabled)',
		textDecoration: 'underline',
	},
	':visited': {
		color: 'var(--epods--color-link)',
		':hover': {
			cursor: 'default',
			color: 'var(--epods--color-btn-primary-disabled)',
			textDecoration: 'underline',
		},
	},
};

export const linkSideBarStyle = (collapsed: any) => {
	return {
		padding: collapsed
			? 'var(--epods--space-inset-s) var(--epods--space-inset-xl) var(--epods--space-inset-s) var(--epods--space-inset-m)'
			: 'var(--epods--space-inset-s)  var(--epods--space-inset-m)',
		fontFamily: 'var(--epods--font-secondary-semibold)',
		fontSize: 'var(--epods--font-size-p)',
		lineSize: 'var(--epods--line-height-h3)',
		textDecoration: 'none',
		color: 'var(--epods--color-brand-grey)',
		display: 'flex',
		alignItems: 'center',
		whiteSpace: 'nowrap',
		overflow: 'hidden',
		textOverflow: 'ellipsis',
		paddingLeft: '6px',
		':hover': {
			lineSize: 'var(--epods--line-height-breadcrumbs)',
			cursor: 'pointer',
			color: 'var(--epods--color-brand-grey)',
			textDecoration: 'none',
		},
		':visited': {
			color: 'var(--epods--color-brand-grey)',
			':hover': {
				cursor: 'var(--epods--property-pointer)',
				color: 'var(--epods--color-brand-grey)',
				textDecoration: 'none',
			},
		},
	};
};
