import { text, select } from '@storybook/addon-knobs';

export default { title: 'Tooltip' };

export const tooltip = () => {
	const tooltip = document.createElement('epo-tooltip');
	tooltip.innerText = 'Tooltips provide additional \ninformation uponhover or click. They often';
	tooltip.text = 'Hover here!';
	tooltip.content = text('content', 'Tooltips display short messages');
	const label = 'position';
	const options = ['right', 'left', 'botton', 'top'];
	const defaultValue = 'right';
	tooltip.iconBefore = text('iconBefore', 'search');
	tooltip.iconAfter = text('iconAfter', 'warning');
	const value = select(label, options, defaultValue);
	tooltip.position = value;

	return tooltip;
};
