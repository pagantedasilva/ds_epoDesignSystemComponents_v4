import { text, boolean } from '@storybook/addon-knobs';

export default { title: 'Drawer' };

export const Drawer = () => {
	const container = document.createElement('div');
	const btn = document.createElement('epo-button');
	btn.textContent = 'Open drawer';
	const drawer = document.createElement('epo-drawer');
	drawer.position = text('position', 'right');
	drawer.isOpen = boolean('isOpen', true);
	btn.addEventListener('click', function() {
		drawer.isOpen = !drawer.isOpen;
	});
	drawer.onClose = function() {
		drawer.isOpen = false;
	};
	drawer.title = text('title', 'Title of the component');
	container.appendChild(btn);
	container.appendChild(drawer);
	return container;
};
