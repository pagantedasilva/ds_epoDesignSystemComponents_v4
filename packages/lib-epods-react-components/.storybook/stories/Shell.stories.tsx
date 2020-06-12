import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Shell, EpoShell } from '../../src';
import { text, boolean, number, object } from '@storybook/addon-knobs';

import { engine } from './0-Welcome.stories';
import { SideBar } from '../../src/components/side-bar/index';
import { DossierInput } from '../../src/components/dossier-input/index';
import { Card } from '../../src/components/card/index';

export default {
	title: 'Shell',
};
const actions = [
	{
		icon: 'search',
		action: () => console.log('Search dispathed'),
	},
	{
		icon: 'error',
		action: () => console.log('Help dispathed'),
	},
	{
		icon: 'settings',
		action: () => console.log('Settings dispathed'),
	},
	{
		icon: 'notifications',
		number: 10,
		action: () => console.log('Notification dispathed'),
	},
];
const items = [
	{ name: 'aa', label: 'Dosier search', icon: 'assessment', tooltip: 'Assessment' },
	{
		name: 'notifications',
		label: 'Notifications',
		icon: 'menu',
		url: '#',
		tooltip: 'Notification option',
	},
	{
		name: 'dosier',
		label: 'Dosier search',
		icon: 'assessment',
		url: '#',
	},
	{ name: 'events', label: 'Events', icon: 'extension', tooltip: 'Events' },
	{ name: 'oustanding', label: 'Outstanding', icon: 'folder', tooltip: 'Outstanding' },
];
const menu = [
	{ name: 'search', label: 'Search', icon: 'search', tooltip: 'Assessment' },
	{ name: 'events_', label: 'Events', icon: 'extension', tooltip: 'Events' },
	{ name: 'oustanding_', label: 'Outstanding', icon: 'folder', tooltip: 'Outstanding' },
];

storiesOf('Shell', module)
	.addParameters({
		info: { disable: false, inline: true, component: Shell, propTables: [EpoShell] },
	})
	.add('Shell', () => (
		<StyletronProvider value={engine}>
			<div>
				<Shell
					headerAppName={text('headerAppName', 'EPO Product')}
					headerActions={object('headerActions', actions)}
					headerDrawer={boolean('headerDrawer', true)}
					headerIsOpenDrawer={boolean('headerIsOpenDrawer', false)}
					headerDrawerTitle={text('headerdrawerTitle', 'Management tools')}
					headerDrawerItems={object('headerDrawerItems', items)}
					menuItems={object('menuItems', menu)}
					menuIsExpanded={boolean('menuIsExpanded', false)}
					headerDrawerItemSelected={text('drawerItemSelected', 'events')}
				>
					<div style={{ padding: '5%' }}>
						<h1>Main Content</h1>
						<Card>
							<p>
								{text(
									'content',
									'Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl',
								)}
							</p>
						</Card>
					</div>
				</Shell>
			</div>
		</StyletronProvider>
	));
