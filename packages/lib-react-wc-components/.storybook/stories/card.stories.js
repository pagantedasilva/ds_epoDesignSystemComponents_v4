import { text } from '@storybook/addon-knobs';

export default { title: 'Card' };

export const card = () => {
	const container = document.createElement('div');
	const title = document.createElement('h2');
	const separator = document.createElement('hr');
	title.textContent = 'Card';
	container.appendChild(title);
	container.appendChild(separator);

	const panel = document.createElement('epo-card');
	panel.textContent =
		' Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl';
	panel.setAttribute('title', text('title', 'Simple Card'));
	panel.setAttribute('icon', text('icon', 'warning'));

	container.appendChild(panel);
	return container;
};

export const imageCard = () => {
	const container = document.createElement('div');
	const title = document.createElement('h2');
	const separator = document.createElement('hr');
	title.textContent = 'Card';
	container.appendChild(title);
	container.appendChild(separator);

	const panel = document.createElement('epo-card');
	panel.textContent = text(
		'textContent',
		' Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl',
	);
	panel.setAttribute('title', text('title', 'New card template'));
	panel.setAttribute('icon', text('icon', 'apps'));
	panel.setAttribute(
		'image',
		text(
			'image',
			'https://ep01.epimg.net/elpais/imagenes/2018/07/04/del_tirador_a_la_ciudad/1530715150_017089_1530715369_noticia_normal.jpg',
		),
	);
	panel.setAttribute('action', text('action', 'Click here!!!'));

	container.appendChild(panel);
	return container;
};
