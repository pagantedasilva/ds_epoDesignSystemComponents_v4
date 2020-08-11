import React from 'react';
import '@epo/css-framework-alpha/lib/index.min.css';
import { Link, Header, Button, Panel as EpoPanel, Input as EpoTextField, SideBar as EpoSidebar, EpoCard, Icon, Textarea, FormControl, EpoDropdown } from '@epo/epods-react-components-alpha';
import Main from './Main';
export const actions = [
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
export const users = [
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

export const content = [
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
const App: React.FC = () => {
	const [value, setValue] = React.useState([]);
	
	const textareaHandler = (e: any) => {
		setValue(e.target.value);
	};

	return (
		<div className="epo-grid-fluid epo-flex-flow-column">
			<div className="epo-row">				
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
				/>
			</div>
			<div className="epo-row epo-flex-grow">
				<Main />
			</div>
			<div className="epo-row">				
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
				/>
			</div>
		</div>
	);
};

export default App;
