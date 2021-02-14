import { styled } from 'baseui';
import { IDummyProps } from './types';

// Link base overrides
export const linkBaseStyles =  {
	textDecoration: 'none',
	fontFamily: 'var(--epods--font-secondary)',
	fontSize: 'var(--epods--font-size-p)',
	fontWeight: 'normal',
	lineHeight: 'var(--epods--line-height-p)',
};

export const labelLinkSidebar = () => {
	return {
		whiteSpace: 'nowrap' as 'nowrap',
		overflow: 'hidden',
		textOverflow: 'ellipsis',
		lineHeight: 'var(--epods--font-size-base-h4)',
	};
};

export const containerLinkSidebarExpanded = () => {
	return { flex: '1', minWidth: '0', display: 'flex', alignItems: 'center' };
};

export const LinkLabelContructor = ({ htmlFor, collapsed }: IDummyProps) => {
	const siderbarCollapsed = htmlFor === 'sideBar' && collapsed ? containerLinkSidebarExpanded() : {};
	const sidebarNonCollapsed = htmlFor === 'sideBar' ? labelLinkSidebar() : {};
	return {
		...siderbarCollapsed,
		...sidebarNonCollapsed,
	};
};

export const LinkLabel = styled<any, 'div', any>('div', ({ $theme }) => {
	return {
		display: 'inline-flex',
		alignItems: 'center',
		borderBottomWidth: '1px',
		borderBottomStyle: 'solid',
		borderBottomColor: 'transparent',
		':hover': {
			color: $theme.colors.linkHover,
			borderBottomColor: 'unset',
		},
		':active': {
			color: $theme.colors.linkActive,
		},
	};
});

export const linkLabelText = ($theme: any) => {
	return {
		fontSize: $theme.link.linkTextSize,
		lineHeight: $theme.link.linkTextHeight,
	};
};

export const linkDisabled = ($theme: any) => {
	return {
		color: $theme.link.linkDisabled,
		cursor: 'not-allowed',
	};
};

export const iconStyles = ({ iconBefore, iconAfter }: IDummyProps) => {
	return {
		fontSize: 'var(--epods--link-icon-size)',
		marginLeft: iconAfter ? 'var(--epods--link-icon-margin)' : '0',
		marginRight: iconBefore ? 'var(--epods--link-icon-margin)' : '0',
		lineHeight: 'var(--epods--link-text-height)',
	};
};

//TODO: review sidebar link styles pending definition
export const linkSideBarStyle = (collapsed: boolean) => {
	return {
		paddingTop: 'var(--epods--space-inset-s)',
		paddingBottom: 'var(--epods--space-inset-s)',
		paddingRight: collapsed ? 'var(--epods--space-inset-s)' : null,
		paddingLeft: collapsed ? 'var(--epods--font-size-base-h4)' : null,
		fontFamily: 'var(--epods--font-secondary-semibold)',
		fontSize: 'var(--epods--link-text-size)',
		lineSize: 'var(--epods--link-text-height)',
		textDecoration: 'none',
		color: 'var(--epods--color-brand-grey)',
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		width: '100%',
		':hover': {
			lineSize: 'var(--epods--link-text-height)',
			cursor: 'pointer',
			color: 'var(--epods--color-brand-grey)',
			textDecoration: 'none',
		},
		':visited': {
			color: 'var(--epods--color-brand-grey)',
			':hover': {
				cursor: 'pointer',
				color: 'var(--epods--color-brand-grey)',
				textDecoration: 'none',
			},
		},
	};
};
