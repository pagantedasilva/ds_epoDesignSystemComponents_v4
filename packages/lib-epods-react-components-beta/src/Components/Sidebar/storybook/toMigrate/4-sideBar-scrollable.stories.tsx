import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { SideBar as EpoSidebar } from '../../';

export default {
	title: 'SideBar',
};

const content = [
	{
		name: 'search',
		label: 'Dosier search',
		icon: 'search',
		tooltip: 'Dosier search',
		URL: '#',
		action: () => alert('Dosier Search'),
	},
	{
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: 'Warnings',
		URL: '#',
		action: () => alert('Warnings'),
	},
	{
		name: 'accessibility',
		label: 'accessibility',
		icon: 'accessibility',
		tooltip: 'accessibility',
		URL: '#',
		action: () => alert('accessibility'),
	},
	{
		name: 'account_balance',
		label: 'account_balance',
		icon: 'account_balance',
		tooltip: 'account_balance',
		URL: '#',
		action: () => alert('account_balance'),
	},
	{
		name: 'feedback',
		label: 'feedback',
		icon: 'feedback',
		tooltip: 'feedback',
		URL: '#',
		action: () => alert('feedback'),
	},
	{
		name: 'info',
		label: 'info',
		icon: 'info',
		tooltip: 'info',
		URL: '#',
		action: () => alert('info'),
	},
	{
		name: 'alarm',
		label: 'alarm',
		icon: 'alarm',
		tooltip: 'alarm',
		URL: '#',
		action: () => alert('alarm'),
	},
	{
		name: 'launch',
		label: 'launch',
		icon: 'launch',
		tooltip: 'launch',
		URL: '#',
		action: () => alert('launch'),
	},
	{
		name: 'restore',
		label: 'restore',
		icon: 'restore',
		tooltip: 'restore',
		URL: '#',
		action: () => alert('restore'),
	},
	{
		name: 'autorenew',
		label: 'autorenew',
		icon: 'autorenew',
		tooltip: 'autorenew',
		URL: '#',
		action: () => alert('autorenew'),
	},
	{
		name: 'bookmark',
		label: 'bookmark',
		icon: 'bookmark',
		tooltip: 'bookmark',
		URL: '#',
		action: () => alert('bookmark'),
	},
	{
		name: 'build',
		label: 'build',
		icon: 'build',
		tooltip: 'build',
		URL: '#',
		action: () => alert('build'),
	},
	{
		name: 'copyright',
		label: 'copyright',
		icon: 'copyright',
		tooltip: 'copyright',
		URL: '#',
		action: () => alert('copyright'),
	},
	{
		name: 'delete',
		label: 'delete',
		icon: 'delete',
		tooltip: 'delete',
		URL: '#',
		action: () => alert('delete'),
	},
	{
		name: 'done',
		label: 'done',
		icon: 'done',
		tooltip: 'done',
		URL: '#',
		action: () => alert('done'),
	},
	{
		name: 'account',
		label: 'Account',
		icon: 'account_circle',
		tooltip: 'Account',
		URL: '#',
		action: () => alert('Account'),
	},
	{
		name: 'events',
		label: 'Events',
		icon: 'assessment',
		tooltip: 'Events',
		URL: '#',
		action: () => alert('Events'),
	},
];

storiesOf('Navigation/SideBar', module).add('SideBar scrollable', () => (
	<StyletronProvider value={engine}>
		<div
			style={{
				width: '600px',
				height: '600px',
				backgroundColor: '#f9f9f9',
				border: '1px solid #f2f2f2',
				display: 'flex',
			}}
		>
			<div style={{ width: '250px' }}>
				<EpoSidebar items={content} isExpanded collapseButton title="Title" itemSelected="search"></EpoSidebar>
			</div>
		</div>
	</StyletronProvider>
));
