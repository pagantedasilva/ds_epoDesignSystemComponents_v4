import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { engine } from './1-sideBar-base.stories';
import { SideBar as EpoSidebar } from '../../..';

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
	{ name: 'folder', label: 'Folder', icon: 'folder', tooltip: 'Folder', URL: '#', action: () => alert('Folder') },
	{ name: 'menu', label: 'Menu', icon: 'menu', tooltip: 'Menu', URL: '#', action: () => alert('Menu') },
	{ name: 'usb', label: 'Usb', icon: 'usb', tooltip: 'Usb', URL: '#', action: () => alert('Usb') },
	{ name: 'nfc', label: 'Nfc', icon: 'nfc', tooltip: 'Nfc', URL: '#', action: () => alert('Nfc') },
	{ name: 'cloud', label: 'Cloud', icon: 'cloud', tooltip: 'Cloud', URL: '#', action: () => alert('Cloud') },
	{
		name: 'battery',
		label: 'Battery',
		icon: 'battery_full',
		tooltip: 'Battery',
		URL: '#',
		action: () => alert('Battery'),
	},
];

storiesOf('Navigation/SideBar/Examples', module).add('SideBar Scrollable', () => (
	<StyletronProvider value={engine}>
		<div style={{ width: '600px', height: '300px', backgroundColor: '#f2f2f2' }}>
			<EpoSidebar items={content} isExpanded collapseButton scrollable></EpoSidebar>
		</div>
	</StyletronProvider>
));
