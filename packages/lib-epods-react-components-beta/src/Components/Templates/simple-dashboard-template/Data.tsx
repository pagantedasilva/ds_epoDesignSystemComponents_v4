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
		url: 'javascript:void(0)',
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
		url: 'javascript:void(0)',
		action: () => alert('Dosier Search'),
	},
	{
		name: 'events',
		label: 'Events',
		icon: 'assessment',
		tooltip: 'Events',
		url: 'javascript:void(0)',
		action: () => alert('Events'),
	},
	{
		name: 'warnings',
		label: 'Warnings',
		icon: 'warning',
		tooltip: 'Warnings',
		url: 'javascript:void(0)',
		action: () => alert('Warnings'),
	},
	{
		name: 'folder',
		label: 'Folder',
		icon: 'folder',
		tooltip: 'Folder',
		url: 'javascript:void(0)',
		action: () => alert('Folder'),
	},
	{
		name: 'menu',
		label: 'Menu',
		icon: 'menu',
		tooltip: 'Menu',
		url: 'javascript:void(0)',
		action: () => alert('Menu'),
	},
	{ name: 'usb', label: 'Usb', icon: 'usb', tooltip: 'Usb', url: 'javascript:void(0)', action: () => alert('Usb') },
	{ name: 'nfc', label: 'Nfc', icon: 'nfc', tooltip: 'Nfc', url: 'javascript:void(0)', action: () => alert('Nfc') },
	{
		name: 'cloud',
		label: 'Cloud',
		icon: 'cloud',
		tooltip: 'Cloud',
		url: 'javascript:void(0)',
		action: () => alert('Cloud'),
	},
	{
		name: 'battery',
		label: 'Battery',
		icon: 'battery_full',
		tooltip: 'Battery',
		url: 'javascript:void(0)',
		action: () => alert('Battery'),
	},
];
