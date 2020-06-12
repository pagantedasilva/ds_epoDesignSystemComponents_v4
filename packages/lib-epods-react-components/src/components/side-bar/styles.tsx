import { styled } from 'styletron-react';

export const Item = styled('div', {
	':hover': {
		background: ' #f4f4f4',
		borderLeft: '4px solid #f4f4f4',
		borderRight: '4px solid #f4f4f4',
	},
});

export const sidebarWrapperCollapsed = {
	display: 'var(--epods--property-inline-block)',
	position: 'var(--epods--property-position-relative)' as 'relative',
	backgroundColor: 'var(--epods--color-white)',
	height: '100%',
	width: 'var(--epods--property-fit-content)',
	top: 0,
};

export const sidebarWrapperExpanded = (widthExpanded: any, alignItems: any) => {
	return {
		display: 'var(--epods--property-inline-block)',
		position: 'var(--epods--property-position-relative)' as 'relative',
		backgroundColor: 'var(--epods--color-white)',
		width: widthExpanded ? widthExpanded : 'var(--epods--property-fit-content)',
		height: '100%',
		top: 0,
		textAlign: alignItems,
	};
};

export const sidebarContent = (scrollable: any) => {
	return {
		overflowY: scrollable
			? ('var(--epods--property-auto)' as 'auto')
			: ('var(--epods--property-hidden)' as 'hidden'),
		overflowX: 'var(--epods--property-hidden)' as 'hidden',
		position: 'var(--epods--property-position-relative)' as 'relative',
		width: '100%',
		maxHeight: 'calc(100% - 30px)',
	};
};

export const sidebarHeader = {
	width: ' 100%',
	botton: '0',
};

export const sidebarFooter = {
	position: 'var(--epods--property-position-absolute)' as 'absolute',
	width: '100%',
	bottom: '0',
};

export const sidebarItem = {
	borderLeft: '4px solid transparent',
	borderRight: '4px solid transparent',
};

export const sidebarItemSelected = {
	background: '#e8f2fd',
	borderLeft: '4px solid #e8f2fd',
	borderRight: '4px solid #94bdf9',
};

export const sidebarSeparator = {
	height: '33px',
};

export const title = {
	color: 'var(--epods--color-brand-grey)',
	margin: 'var(--epods--space-inset-m) var(--epods--space-inset-m)',
};

export const separator = {
	width: '100%',
	border: ' solid 1px #dddddd',
	margin: '0px 0px',
};
