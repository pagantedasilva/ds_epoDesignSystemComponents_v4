import { text, boolean } from '@storybook/addon-knobs';

export default { title: 'Progress Bar' };
function setValue(id: string) {
	let prValue = 0;
	setInterval(() => {
		prValue !== 100 ? (prValue += 5) : (prValue = 0);
		document.getElementById(id).value = prValue;
	}, 1000);
}
export const progressBar = () => {
	const progressBar = document.createElement('epo-progress-bar');
	progressBar.id = 'pr1';
	progressBar.value = 0;
	progressBar.barType = text('barType', 'custom');
	setValue('pr1');
	return progressBar;
};

export const progressBarLabeled = () => {
	const progressBar = document.createElement('epo-progress-bar');
	progressBar.id = 'pr2';
	progressBar.value = 0;
	progressBar.showLabel = boolean('showLabel', true);

	setValue('pr2');

	return progressBar;
};
