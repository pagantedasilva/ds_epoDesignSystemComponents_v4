export const sidebarWrapperCollapsed = {
	display: 'flex',
	flexFlow: 'column nowrap',
	justifyContent: 'space-between',
	backgroundColor: 'var(--epods--color-white)',
	width: 'var(--epods--sidebar-width-collapsed)',
	height: '100%',
};

export const sidebarTitle = {
	flexGrow: 0,
};

export const sidebarTopItems = {
	flexGrow: 1,
	maxHeight: '100%',
	overflow: 'hidden',
};

export const sidebarTopList = (collapsed: boolean) => {
	return {
		minHeight: '100%',
		maxHeight: '100%',
		overflow: collapsed ? 'hidden' : 'auto',
	};
};

export const sidebarBottomItems = {
	flexGrow: 0,
	borderTop: '1px solid #f2f2f2',
};

export const sidbarCollapse = {
	borderTop: '1px solid #f2f2f2',
};

export const sidebarWrapperExpanded = (alignItems: any) => {
	return {
		display: 'flex',
		flexFlow: 'column nowrap',
		backgroundColor: 'var(--epods--color-white)',
		width: 'var(--epods--sidebar-width)',
		height: '100%',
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

export const sidebarItem = (collapsed: boolean | undefined) => {
	return {
		borderLeft: '4px solid transparent',
		borderRight: '4px solid transparent',
		height: 'var(--epods--sidebar-item-height)',
		display: 'flex',
		paddingLeft: collapsed ? '--epods--line-height-h2' : '',
		justifyContent: collapsed ? '' : 'center',
	};
};

export const sidebarItemSelected = (collapsed: boolean | undefined) => {
	return {
		background: 'var(--epods--color-sidebar-selected-border-left)',
		borderLeft: '4px solid var(--epods--color-sidebar-selected-border-left)',
		borderRight: '4px solid var(--epods--color-sidebar-selected-border-right)',
		height: 'var(--epods--sidebar-item-height)',
		display: 'flex',
		paddingLeft: collapsed ? '--epods--line-height-h2' : '',
		justifyContent: collapsed ? '' : 'center',
	};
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
	borderWidth: '1px 0 0 0',
};
