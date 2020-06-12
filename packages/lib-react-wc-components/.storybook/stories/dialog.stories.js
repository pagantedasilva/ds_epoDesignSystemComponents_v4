import { text, boolean } from '@storybook/addon-knobs';

export default { title: 'Dialog' };

export const dialog = () => {
	const dialog = document.createElement('epo-dialog');
	const p = document.createElement('p');
	p.textContent =
		'Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl';
	dialog.appendChild(p);
	dialog.header = text('header', 'Header Dialog');
	dialog.isOpen = boolean('isOpen', true);
	return dialog;
};
