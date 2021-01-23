import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { EpoShell as Shell } from '../..';
import { engine } from '../../../../../.storybook/StyletronEngine';
import { Card } from '../../../Card';

export default {
	title: 'Shell',
};
const actions = [
	{
		icon: 'search',
		action: () => console.log('Search dispathed'),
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

storiesOf('Patterns/Shell', module)
	.addParameters({
		info: { disable: false, inline: true, component: Shell, propTables: [Shell] },
	})
	.add('Shell', () => (
		<StyletronProvider value={engine}>
			<div>
				<Shell
					headerAppName={'EPO Product'}
					headerActions={actions}
					headerDrawer={true} // playable
					headerIsOpenDrawer={false} // playable
					headerDrawerTitle={'Management tools'}
					headerDrawerItems={items}
					menuItems={menu}
					menuIsExpanded={false} // playable
					headerDrawerItemSelected={'events'}
				>
					<div style={{ padding: '5%' }}>
						<h1>Main Content</h1>
						<Card>
							<p>Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl</p>
						</Card>
					</div>
				</Shell>
			</div>
		</StyletronProvider>
	));
