// import { text } from '@storybook/addon-knobs';
export default { title: 'Dossior input' };

const options = [
	{ label: 'EP12345678', id: 'EP12345678' },
	{ label: 'EP12345678.X', id: 'EP12345678.X' },
	{ label: 'EP43875847', id: 'EP43875847' },
	{ label: 'EP43483292', id: 'EP43483292' },
];

export const dossierInput = () => {
	function init() {
		const dinput = document.getElementById('dinput');
		// dinput.addEventListener('click', doSomething);
		dinput.options = options;
	}
	customElements.whenDefined('epo-dossier-input').then(() => {
		init();
	});
	return '<epo-dossier-input id="dinput"></epo-dossier-input>';
};
