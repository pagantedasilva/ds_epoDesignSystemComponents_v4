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
		name: 'events',
		label: 'Events',
		icon: 'assessment',
		tooltip: 'Events',
		URL: '#',
		action: () => alert('Events'),
	},
	{
		itemsGroup: [
			{
				name: 'search2',
				label: 'Dosier search',
				icon: 'search',
				tooltip: 'Dosier search',
				URL: '#',
				action: () => alert('Dosier Search'),
			},
			{
				name: 'events2',
				label: 'Events',
				icon: 'assessment',
				tooltip: 'Events',
				URL: '#',
				action: () => alert('Events'),
			},
		],
	},
	{
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: 'Warnings',
		URL: '#',
		action: () => alert('Warnings'),
	},
	{ name: 'info', label: 'Info', icon: 'info', tooltip: 'Info', URL: '#', action: () => alert('Info') },
];

storiesOf('Navigation/SideBar', module).add('SideBar Expanded', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '600px', height: '300px', backgroundColor: '#f2f2f2' }}>
			<EpoSidebar items={content} isExpanded collapseButton={false}></EpoSidebar>
		</div>
	</StyletronProvider>
));
