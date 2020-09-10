import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-sidebar-' });
import { SideBar, EpoSideBar } from '../';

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
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: 'Warnings',
		URL: '#',
		action: () => alert('Warnings'),
	},
	{ name: 'info', label: 'Info', icon: 'info', tooltip: 'Info', URL: '#' },
];

<<<<<<< HEAD
storiesOf('Navigation/SideBar', module)
.addParameters({
	info: {
		disable: false,
		propTables: [EpoSideBar],
		inline: true,
		source: false,
		text: `
=======
storiesOf('SideBar', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [EpoSideBar],
			inline: true,
			source: false,
			text: `
>>>>>>> 6d726e43b1a4a6827fc84f1189a1c71ab5c62da5
		export const Demo = () => {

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
					name: 'warnings',
					label: 'Warnings',
					icon: 'warning',
					tooltip: 'Warnings',
					URL: '#',
					action: () => alert('Warnings'),
				},
				{ name: 'info', label: 'Info', icon: 'info', tooltip: 'Info', URL: '#' },
			];
		
			return (
				<EpoSidebar items={content} isExpanded collapseButton  title="Title"></EpoSidebar>
			);
		};`,
		},
	})
	.add('SideBar Base', () => (
		<StyletronProvider value={engine}>
			<div style={{ width: '600px', height: '300px', backgroundColor: '#f2f2f2' }}>
				<EpoSideBar items={content} isExpanded collapseButton title="Title"></EpoSideBar>
			</div>
		</StyletronProvider>
	));
