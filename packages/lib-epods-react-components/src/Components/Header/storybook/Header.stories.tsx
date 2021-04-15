import React from 'react';
import { Header, ButtonGroup, Button } from '../..';

export default {
	title: 'Overlays/Feedback',
	component: Header,
	argTypes: {},
	parameters: {
		actions: {
			//argTypesRegex: '^on.*',
			//handles: ['mouseover', 'click .btn'],
		},
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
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

export const HeaderDemo = () => {
	return (
		<Header
			appName={'EPO Product'}
			isDrawer={true}
			drawerTitle={'Management tools'}
			drawerItems={users}
			isOpenDrawer={false}
			drawerItemSelected={'events'}
			centerSection={
				<>
					<ButtonGroup className="mr-m" mode={'checkbox'} selected={[]}>
						<Button iconBefore={'description'}></Button>
						<Button iconBefore={'list'}></Button>
						<Button iconBefore={'note_add'}></Button>
					</ButtonGroup>
					<ButtonGroup className="mr-m" mode={'checkbox'} selected={[]}>
						<Button iconBefore={'content_copy'}></Button>
						<Button iconBefore={'attach_file'}></Button>
					</ButtonGroup>
					<ButtonGroup className="mr-m" mode="radio">
						<Button iconBefore={'folder_special'}></Button>
						<Button iconBefore={'picture_as_pdf'}></Button>
						<Button iconBefore={'folder_open'}></Button>
					</ButtonGroup>
				</>
			}
			rightSection={
				<ButtonGroup mode="radio">
					<Button iconBefore={'search'}></Button>
					<Button iconBefore={'settings'}></Button>
					<Button iconBefore={'person'}></Button>
					<Button iconBefore={'settings_backup_restore'}></Button>
				</ButtonGroup>
			}
		/>
	);
};
