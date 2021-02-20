import { styled } from 'baseui';
import { StyleObject } from 'styletron-standard';
import { IDummyProps } from './types';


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


/**
 * 
 * ICON STYLES
 */
export const iconStyles = ({ iconBefore, iconAfter }: IDummyProps) => {
	return {
		fontSize: 'var(--epods--link-icon-size)',
		lineHeight: 'var(--epods--line-height-p)',
		verticalAlign: 'top'
	};
};

export const iconBeforeStyles = (props: IDummyProps) => {
	return { marginRight: props.label || props.children ? 'var(--epods--link-icon-margin)' : '0' }
}

export const iconAfterStyles = (props: IDummyProps) => {
	return { marginLeft: props.label || props.children ? 'var(--epods--link-icon-margin)' : '0' }
}


/**
 * 
 * GLOBAL STYLES
 */
export const LinkLabel = styled<any, 'span', any>('span', ({ disabled, collapsed, isSidebar, $theme }) => {
	return {
		textDecoration: 'none',
		fontFamily: 'var(--epods--font-secondary)',
		fontWeight: 'normal',
		fontSize: $theme.link.linkTextSize,
		lineHeight: $theme.link.linkTextHeight,
		cursor: disabled ? 'not-allowed' : 'inherit',
		borderBottomWidth: '1px',
		borderBottomStyle: 'solid',
		borderBottomColor: 'transparent',
		color: disabled ? '#90CAF9' : '#066AE3', // blue 200 : primary
		':hover': {
			// color: $theme.colors.linkHover,
			color: disabled ? '#90CAF9' : '#1565C0', // blue 800
			borderBottomColor: 'unset',
		},
		':active': {
			//color: $theme.colors.linkActive,
			color: disabled ? '#90CAF9' : '#0D47A1', // blue 900
		},
		':visited': {
			color: disabled ? '#90CAF9' : '#7E57C2', // deep purple 400
		},
		...isSidebar ? linkSideBarStyle(collapsed) : {}
	} as StyleObject;
});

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
