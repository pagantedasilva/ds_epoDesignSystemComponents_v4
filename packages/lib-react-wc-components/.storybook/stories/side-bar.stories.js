import { text, boolean } from '@storybook/addon-knobs';

export default { title: 'SideBar' };

const users = [
	{ name: 'aa', label: 'Dosier search', icon: 'assessment' },
	{ name: 'notifications', label: 'Notifications', icon: 'menu' },
	{
		itemsGroup: [
			{ name: 'dosier', label: 'Dosier search', icon: 'assessment' },
			{ name: 'events', label: 'Events', icon: 'search' },
		],
	},
	{ name: 'dd', label: 'Dosier search', icon: 'folder' },
	{ name: 'oustanding', label: 'Outstanding', icon: 'extension' },
];

export const SideBar = () => {
	const container = document.createElement('div');
	container.style.width = '600px';
	container.style.height = '400px';
	container.style.background = 'grey';

	const sideBar = document.createElement('epo-side-bar');
	sideBar.items = users;
	sideBar.title = text('title', 'Menu');
	sideBar.isExpanded = boolean('isExpanded', false);
	sideBar.collapseButton = boolean('collapseButton', true);
	sideBar.widthExpanded = text('widthExpanded', '');
	sideBar.alignItems = text('alignItems', '');
	sideBar.itemSelected = text('itemSelected', 'dosier');
	container.appendChild(sideBar);

	return container;
};
