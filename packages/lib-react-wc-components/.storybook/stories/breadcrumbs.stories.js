// import { text } from '@storybook/addon-knobs';
export default { title: 'Breadcrumbs' };

const items1 = [
	{ id: 'ln1', label: 'Parent page', url: 'https://www.wikipedia.org' },
	{ id: 'ln2', label: 'Sub-partent page', url: '#' },
	{ id: 'ln3', label: 'Current page', url: '#' },
];

const items2 = [
	{ home: '#parent' },
	{ label: 'Parent page', url: 'https://www.wikipedia.org' },
	{ label: 'Sub-partent page', url: '#' },
	{ label: 'Current page', url: '#' },
];

export const breadcrumbs = () => {
	const br = document.createElement('epo-breadcrumbs');
	br.items = items1;
	return br;
};
export const breadcrumbsHome = () => {
	const br = document.createElement('epo-breadcrumbs');
	br.items = items2;
	return br;
};
