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
		paddingTop: 'var(--epods--space-inset-s)',
		paddingBottom: 'var(--epods--space-inset-s)',
		paddingRight: collapsed ? 'var(--epods--space-inset-s)' : null,
		paddingLeft: collapsed ? 'var(--epods--font-size-base-h4)' : null,
		fontFamily: 'var(--epods--font-secondary-semibold)',
		fontSize: 'var(--epods--font-size-p)',
		lineSize: 'var(--epods--line-height-h3)',
		textDecoration: 'none',
		color: 'var(--epods--color-brand-grey)',
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		width: '100%',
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
export const containerLinkSidebarExpanded = () => {
	return { flex: '1', minWidth: '0', display: 'flex', alignItems: 'center' };
};

export const labelLinkSidebar = () => {
	return {
		whiteSpace: 'nowrap' as 'nowrap',
		overflow: 'hidden',
		textOverflow: 'ellipsis',
		lineHeight: 'var(--epods--font-size-base-h4)',
	};
};
