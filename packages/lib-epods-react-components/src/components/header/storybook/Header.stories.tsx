import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Header, EpoHeader, Link, ButtonGroup, Button } from '../../..';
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
storiesOf('Patterns|Header', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [EpoHeader],
			inline: true,
			source: false,
			text: `
		export const Demo = () => {
			return (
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
				<Header
					appName={'EPO Product'}
					headerActions={actions}
					isDrawer={true}
					drawerTitle={'Management tools'}
					drawerItems={users}
					isOpenDrawer={false}
					drawerItemSelected={'events'}
					leftSection={<Link>Menu</Link>}
					left2Section={<Link>Menu</Link>}
					left3Section={<Link>Menu</Link>}
					centerSection={<Link>Menu</Link>}
					rightSection={<Link>Logout</Link>}
					right2Section={<Link>link</Link>}
				/>
			);
		};`,
		},
	})
	.add('Header', () => (
		<StyletronProvider value={engine}>
			<div>
				<Header
					appName={text('appName', 'EPO Product')}
					headerActions={object('headerActions', actions)}
					isDrawer={boolean('isDrawer', true)}
					drawerTitle={text('drawerTitle', 'Management tools')}
					drawerItems={users}
					isOpenDrawer={boolean('isOpenDrawer', false)}
					drawerItemSelected={text('drawerItemSelected', 'events')}
					leftSection={
						<ButtonGroup mode={'checkbox'}>
							<Button>One</Button>
							<Button>Two</Button>
							<Button>Three</Button>
						</ButtonGroup>
					}
					left2Section={
						<ButtonGroup mode={'checkbox'}>
							<Button>One</Button>
							<Button>Three</Button>
						</ButtonGroup>
					}
					left3Section={
						<ButtonGroup mode={'checkbox'}>
							<Button>One</Button>
							<Button>Three</Button>
						</ButtonGroup>
					}
					centerSection={<Link>Menu</Link>}
					rightSection={<Link>Logout</Link>}
					right2Section={					
						<ButtonGroup mode={'checkbox'}>
							<Button>One</Button>
							<Button>Three</Button>
						</ButtonGroup>
					}
				/>
			</div>
		</StyletronProvider>
	));
