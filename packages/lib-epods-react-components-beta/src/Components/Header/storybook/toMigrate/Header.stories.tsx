import React from 'react';
import { storiesOf } from '@storybook/react';
import { Provider as StyletronProvider } from 'styletron-react';
import { Header } from '../../';
import { ButtonGroup } from '../../../Button-group';
import { Button } from '../../../Button';
import { Toolbar } from '../../../Toolbar';
import { engine } from '../../../../../.storybook/StyletronEngine';

export default {
	title: 'Header',
};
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
storiesOf('Patterns/Header', module)
	.addParameters({
		info: {
			disable: false,
			propTables: [],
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
					appName={'EPO Product'}
					isDrawer={true}
					drawerTitle={'Management tools'}
					drawerItems={users}
					isOpenDrawer={false}
					drawerItemSelected={'events'}
					centerSection={
						<>
							<Toolbar spacing="mr-m">
								<ButtonGroup mode={'checkbox'} selected={[]}>
									<Button iconBefore={'description'}></Button>
									<Button iconBefore={'list'}></Button>
									<Button iconBefore={'note_add'}></Button>
								</ButtonGroup>
							</Toolbar>
							<Toolbar spacing="mr-m">
								<ButtonGroup mode={'checkbox'} selected={[]}>
									<Button iconBefore={'content_copy'}></Button>
									<Button iconBefore={'attach_file'}></Button>
								</ButtonGroup>
							</Toolbar>
							<Toolbar spacing="mr-m">
								<ButtonGroup mode="radio">
									<Button iconBefore={'folder_special'}></Button>
									<Button iconBefore={'picture_as_pdf'}></Button>
									<Button iconBefore={'folder_open'}></Button>
								</ButtonGroup>
							</Toolbar>
						</>
					}
					rightSection={
						<Toolbar spacing="mr-m">
							<ButtonGroup mode="radio" navigationStyle>
								<Button iconBefore={'search'}></Button>
								<Button iconBefore={'settings'}></Button>
								<Button iconBefore={'person'}></Button>
								<Button iconBefore={'settings_backup_restore'}></Button>
							</ButtonGroup>
						</Toolbar>
					}
				/>
			</div>
		</StyletronProvider>
	));
