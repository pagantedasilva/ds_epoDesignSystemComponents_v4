import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Header } from '../../..';
import { text, boolean, object } from '@storybook/addon-knobs';
import { Client as Styletron } from 'styletron-engine-atomic';
export const engine = new Styletron({ prefix: 'epo-header-' });

export default {
	title: 'Header',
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
const users = [
	{ name: 'aa', label: 'Dosier search', icon: 'assessment', tooltip: 'Assessment' },
	{
		name: 'notifications',
		label: 'Notifications',
		icon: 'menu',
		url: '#',
	},
	{ name: 'events', label: 'Events', icon: 'extension' },
	{ name: 'oustanding', label: 'Outstanding', icon: 'folder', tooltip: 'Outstanding' },
];
storiesOf('Header', module).add('Header', () => (
	<StyletronProvider value={engine}>
		<div style={{ border: '1px solid grey' }}>
			<Header
				appName={text('appName', 'EPO Product')}
				headerActions={object('headerActions', actions)}
				isDrawer={boolean('isDrawer', true)}
				drawerTitle={text('drawerTitle', 'Management tools')}
				drawerItems={users}
				isOpenDrawer={boolean('isOpenDrawer', false)}
				drawerItemSelected={text('drawerItemSelected', 'events')}
				// centerSection={<p>Menu</p>}
				// rightSection={<p>Logout</p>}
			/>
		</div>
	</StyletronProvider>
));
