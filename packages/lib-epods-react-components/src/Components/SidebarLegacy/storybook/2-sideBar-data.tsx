import React from 'react';
import { StatefulPopover as Popover } from '../../Popover';
import { List } from '../../List';

export const contentSidebarBase = [
	{
		name: 'search',
		label: 'Dosier search',
		icon: 'search',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Dosier Search'),
	},
	{
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Warnings'),
	},
	{
		name: 'accessibility',
		label: 'accessibility',
		icon: 'accessibility',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('accessibility'),
	},
	{
		name: 'account_balance',
		label: 'account_balance',
		icon: 'account_balance',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('account_balance'),
	},
	{
		name: 'feedback',
		label: 'feedback',
		icon: 'feedback',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('feedback'),
	},
	{
		name: 'info',
		label: 'info',
		icon: 'info',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('info'),
	},
	{
		name: 'alarm',
		label: 'alarm',
		icon: 'alarm',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('alarm'),
	},
	{
		name: 'launch',
		label: 'launch',
		icon: 'launch',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('launch'),
	},
	{
		name: 'restore',
		label: 'restore',
		icon: 'restore',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('restore'),
	},
	{
		name: 'autorenew',
		label: 'autorenew',
		icon: 'autorenew',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('autorenew'),
	},
	{
		name: 'bookmark',
		label: 'bookmark',
		icon: 'bookmark',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('bookmark'),
	},
	{
		name: 'build',
		label: 'build',
		icon: 'build',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('build'),
	},
	{
		name: 'copyright',
		label: 'copyright',
		icon: 'copyright',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('copyright'),
	},
	{
		name: 'delete',
		label: 'delete',
		icon: 'delete',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('delete'),
	},
	{
		name: 'done',
		label: 'done',
		icon: 'done',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('done'),
	},
];

export const bottomContent = [
	{
		name: 'account',
		label: 'Account',
		icon: 'account_circle',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Account'),
	},
	{
		name: 'events',
		label: 'Events',
		icon: 'assessment',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Events'),
	},
];

export const contentSideBarExpanded = [
	{
		name: 'search',
		label: 'Dosier search',
		icon: 'search',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Dosier Search'),
	},
	{
		name: 'events',
		label: 'Events',
		icon: 'assessment',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Events'),
	},
	{
		itemsGroup: [
			{
				name: 'search2',
				label: 'Dosier search',
				icon: 'search',
				tooltip: {
					content: 'Bla',
					position: 'right',
					onMouseEnterDelay: 300,
					onMouseLeaveDelay: 0,
				},
				URL: '#',
				action: () => alert('Dosier Search'),
			},
			{
				name: 'events2',
				label: 'Events',
				icon: 'assessment',
				tooltip: {
					content: 'Bla',
					position: 'right',
					onMouseEnterDelay: 300,
					onMouseLeaveDelay: 0,
				},
				URL: '#',
				action: () => alert('Events'),
			},
		],
	},
	{
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Warnings'),
	},
	{
		name: 'info',
		label: 'Info',
		icon: 'info',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
	},
];

export const contentSideBarCollapseButton = [
	{
		name: 'search',
		label: 'Dosier search',
		icon: 'search',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Dosier Search'),
	},
	{
		name: 'events',
		label: 'Events',
		icon: 'assessment',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Events'),
	},
	{
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Warnings'),
	},
	{
		name: 'info',
		label: 'Info',
		icon: 'info',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
	},
];

export const contentSideBarScrollable = [
	{
		name: 'search',
		label: 'Dosier search',
		icon: 'search',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Dosier Search'),
	},
	{
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Warnings'),
	},
	{
		name: 'accessibility',
		label: 'accessibility',
		icon: 'accessibility',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('accessibility'),
	},
	{
		name: 'account_balance',
		label: 'account_balance',
		icon: 'account_balance',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('account_balance'),
	},
	{
		name: 'feedback',
		label: 'feedback',
		icon: 'feedback',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('feedback'),
	},
	{
		name: 'info',
		label: 'info',
		icon: 'info',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('info'),
	},
	{
		name: 'alarm',
		label: 'alarm',
		icon: 'alarm',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('alarm'),
	},
	{
		name: 'launch',
		label: 'launch',
		icon: 'launch',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('launch'),
	},
	{
		name: 'restore',
		label: 'restore',
		icon: 'restore',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('restore'),
	},
	{
		name: 'autorenew',
		label: 'autorenew',
		icon: 'autorenew',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('autorenew'),
	},
	{
		name: 'bookmark',
		label: 'bookmark',
		icon: 'bookmark',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('bookmark'),
	},
	{
		name: 'build',
		label: 'build',
		icon: 'build',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('build'),
	},
	{
		name: 'copyright',
		label: 'copyright',
		icon: 'copyright',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('copyright'),
	},
	{
		name: 'delete',
		label: 'delete',
		icon: 'delete',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('delete'),
	},
	{
		name: 'done',
		label: 'done',
		icon: 'done',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('done'),
	},
	{
		name: 'account',
		label: 'Account',
		icon: 'account_circle',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Account'),
	},
	{
		name: 'events',
		label: 'Events',
		icon: 'assessment',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Events'),
	},
];

export const contentSideBarWithTitle = [
	{
		name: 'search',
		label: 'Dosier search',
		icon: 'search',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Dosier Search'),
	},
	{
		name: 'events',
		label: 'Events',
		icon: 'assessment',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Events'),
	},
	{
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Warnings'),
	},
];

export const contentSideBarItemSelected = [
	{
		name: 'search',
		label: 'Dosier search',
		icon: 'search',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Dosier Search'),
	},
	{
		name: 'events',
		label: 'Events',
		icon: 'assessment',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Events'),
	},
	{
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Warnings'),
	},
];

export const contentSideBarAlignItems = [
	{
		name: 'search',
		label: 'Dosier search',
		icon: 'search',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Dosier Search'),
	},
	{
		name: 'events',
		label: 'Events',
		icon: 'assessment',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Events'),
	},
	{
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Warnings'),
	},
];

export const contentSideBarBottomSection = [
	{
		name: 'search',
		label: 'Dosier search',
		icon: 'search',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Dosier Search'),
	},
	{
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Warnings'),
	},
	{
		name: 'accessibility',
		label: 'accessibility',
		icon: 'accessibility',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('accessibility'),
	},
	{
		name: 'account_balance',
		label: 'account_balance',
		icon: 'account_balance',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('account_balance'),
	},
];

export const contentSideBarWithSubItems = [
	{
		name: 'search',
		label: 'Dosier search',
		icon: 'search',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Dosier Search'),
		iconAfter: 'chevron_right',
		wrap: Popover,
		wrapProps: {
			anchorProps: {
				style: {
					display: 'block'
				}
			},
			overrides: {
				Inner: {
					style : {
						paddingTop: 0,
						paddingBottom: 0,
						paddingRight: 0,
						paddingLeft: 0,
					}
				},
				Body: {
					style : {
						zIndex: 10
					}
				}
			},
			content: () =>
				<List
					items={[{label: 'Sub Item 1'}, {label: 'Sub Item 2'}]}
					onItemSelect={(item) => alert()}
				/>,
			triggerType: 'hover',
			ignoreBoundary: true,
			returnFocus: true,
			placement: 'rightTop',
			onMouseLeaveDelay: 50,
			showArrow: false,
			popoverMargin: 5,
		},
	},
	{
		name: 'events',
		label: 'Events',
		icon: 'assessment',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Events'),
	},
	{
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: {
			content: 'Bla',
			position: 'right',
			onMouseEnterDelay: 300,
			onMouseLeaveDelay: 0,
		},
		URL: '#',
		action: () => alert('Warnings'),
		iconAfter: 'chevron_right',
		wrap: Popover,
		wrapProps: {
			anchorProps: {
				style: {
					display: 'block'
				}
			},
			overrides: {
				Inner: {
					style : {
						paddingTop: 0,
						paddingBottom: 0,
						paddingRight: 0,
						paddingLeft: 0,
					}
				},
				Body: {
					style : {
						zIndex: 10
					}
				}
			},
			content: () =>
					<List
							items={[{label: 'Sub Item 1'}, {label: 'Sub Item 2'}]}
							onItemSelect={(item) => alert()}
					/>,
			triggerType: 'hover',
			ignoreBoundary: true,
			returnFocus: true,
			placement: 'rightTop',
			onMouseLeaveDelay: 50,
			showArrow: false,
			popoverMargin: 5,
		},
	},
];
