import { styled } from 'baseui';

export const LinkLabelContructor = styled<any, 'span', any>('span', ({ htmlFor, collapsed, $theme }) => {
	const siderbarCollapsed = htmlFor === 'sideBar' && collapsed ? containerLinkSidebarExpanded() : {};
	const sidebarNonCollapsed = htmlFor === 'sideBar' ? labelLinkSidebar() : {};
	return {
		...siderbarCollapsed,
		...sidebarNonCollapsed,
	};
});

export const LinkLabel = styled<any, 'span', any>('span', ({ $theme }) => {
	return {
		display: 'inline-flex', 
		alignItems: 'center',
		lineHeight: '21px', // TODO: @Marta:  get fromt variable, 22px of lineHeight - 1px because of the border
		borderBottomWidth: '1px',
		borderBottomStyle: 'solid',
		borderBottomColor: 'transparent',
		':hover': {
			borderBottomColor: 'unset',
		}
	};
});

export const LinkLabelText = styled<any, 'span', any>('span', ({ iconBefore, iconAfter, $theme }) => {
	const marginBefore = iconBefore ? {marginLeft: '5px'} : {} // TODO: @Marta:  get fromt variable
	const marginAfter = iconAfter ? {marginRight: '5px'} : {} // TODO: @Marta:  get fromt variable
	return {
		...marginBefore,
		...marginAfter,
	};
});


export const linkBaseStyle = (props: any) => {
	return {
		fontFamily: props.bold
			? 'var(--epods--font-secondary-semibold) !important'
			: 'var(--epods--font-secondary) !important',
		textDecoration: 'none !important',
		fontSize: 'var(--epods--link-text-size) !important',
		lineSize: 'var(--epods--link-text-height) !important',
		color: 'var(--epods--color-blue-a-700) !important',
		':hover': {
			lineSize: 'var(--epods--link-text-height) !important',
			cursor: 'pointer',
			color: 'var(--epods--color-blue-800) !important',
			textDecoration: 'underline !important',
		},
		':active': {
			lineSize: 'var(--epods--link-text-height) !important',
			cursor: 'pointer',
			color: 'var(--epods--color-blue-900) !important',
			textDecoration: 'none !important',
		},
		':visited': {
			color: 'var(--epods--color-deeppurple-400) !important',
			':hover': {
				cursor: 'var(--epods--property-pointer)',
				color: 'var(--epods--color-blue-800) !important',
				textDecoration: 'none !important',
			},
		},
		outlineColor: 'var(--epods--color-focus)',
	};
};

export const linkContainerStyle = {
	display: 'inline-flex',
	borderBottom: '2px solid blue',
	'&:hover': {
		borderBottom: '2px solid red',
	},
	'::active': {
		borderBottom: '2px solid orange',
	},
	':visited': {
		borderBottom: '2px solid brown',
	},
};

export const linkBaseStyleDisabled = {
	fontFamily: 'var(--epods--font-secondary) !important',
	fontSize: 'var(--epods--link-text-size)',
	lineSize: 'var(--epods--link-text-height)',
	color: 'var(--epods--color-blue-800) !important',
	pointerEvents: 'none !important',
	textDecoration: 'none !important',
	':hover': {
		lineSize: 'var(--epods--link-text-height)',
		cursor: 'default',
		color: 'var(--epods--color-blue-800) !important',
		textDecoration: 'underline !important',
	},
	':visited': {
		color: 'var(--epods--color-blue-800) !important',
		':hover': {
			cursor: 'default',
			color: 'var(--epods--color-blue-800) !important',
			textDecoration: 'underline !important',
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
		fontSize: 'var(--epods--link-text-size)',
		lineSize: 'var(--epods--link-text-height)',
		textDecoration: 'none !important',
		color: 'var(--epods--color-brand-grey)',
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		width: '100%',
		':hover': {
			lineSize: 'var(--epods--link-text-height)',
			cursor: 'pointer',
			color: 'var(--epods--color-brand-grey)',
			textDecoration: 'none !important',
		},
		':visited': {
			color: 'var(--epods--color-brand-grey)',
			':hover': {
				cursor: 'var(--epods--property-pointer)',
				color: 'var(--epods--color-brand-grey)',
				textDecoration: 'none !important',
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
