import { styled } from '../../Themes';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { IDummyProps } from './types';

/**
 *
 * LINK STYLES
 */
export const StyledLink = styled<IDummyProps, 'a', typeof Theme>('a', ({ collapsed, isSidebar, disabled, $theme }) => {
	const sidebarStyles = isSidebar ? linkSideBarStyle(collapsed) : {};
	console.log(disabled, $theme);
	return {
		textDecoration: 'none',
		fontFamily: $theme.link.linkTextFamily,
		fontWeight: 'normal',
		fontSize: $theme.link.linkTextSize,
		lineHeight: $theme.link.linkTextHeight,
		cursor: disabled ? 'not-allowed' : 'pointer',
		borderBottomWidth: '0px',
		borderBottomStyle: 'solid',
		borderBottomColor: 'transparent',
		color: disabled ? $theme.link.linkDisabled : $theme.colors.linkText,
		':hover': {
			borderBottomWidth: '1px',
			color: disabled ? $theme.link.linkDisabled : $theme.colors.linkHover,
			borderBottomColor: 'unset',
			textDecoration: 'none',
		},
		':active': {
			color: disabled ? $theme.link.linkDisabled : $theme.colors.linkActive,
			textDecoration: 'none',
		},
		':visited': {
			color: disabled ? $theme.link.linkDisabled : $theme.colors.linkVisited,
			textDecoration: 'none',
		},
		...sidebarStyles,
	};
});

/** Icons */
export const iconStyles = ({ iconBefore, iconAfter }: IDummyProps, theme: typeof Theme) => {
	return {
		fontSize: theme.link.iconSize,
		lineHeight: theme.link.linkTextHeight,
		verticalAlign: 'top',
	};
};

export const iconBeforeStyles = (props: IDummyProps, theme: typeof Theme) => {
	return { marginRight: props.children ? theme.link.iconMargin : '0' };
};

export const iconAfterStyles = (props: IDummyProps, theme: typeof Theme) => {
	return { marginLeft: props.children ? theme.link.iconMargin : '0' };
};

/**
 *
 *  ----- SIDEBAR -----
 *
 */
const labelLinkSidebar = () => {
	return {
		whiteSpace: 'nowrap' as 'nowrap',
		overflow: 'hidden',
		textOverflow: 'ellipsis',
		lineHeight: 'var(--epods--font-size-base-h4)',
	};
};

const containerLinkSidebarExpanded = () => {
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

//TODO: review sidebar link styles pending definition
export const linkSideBarStyle = (collapsed: boolean | undefined) => {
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
