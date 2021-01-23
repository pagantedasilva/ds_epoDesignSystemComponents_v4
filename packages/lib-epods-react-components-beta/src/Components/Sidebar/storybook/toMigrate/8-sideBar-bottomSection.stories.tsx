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
];
const bottomContent = [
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

storiesOf('Navigation/SideBar', module).add('SideBar Bottom Section', () => (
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
			<div>
				<EpoSidebar
					items={content}
					bottomItems={bottomContent}
					isExpanded
					collapseButton
					title="Title"
					itemSelected="search"
				></EpoSidebar>
			</div>
		</div>
	</StyletronProvider>
));
