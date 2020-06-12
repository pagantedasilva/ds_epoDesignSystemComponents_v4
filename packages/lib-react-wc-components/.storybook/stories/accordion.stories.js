// import { text } from '@storybook/addon-knobs';
import { text, boolean } from '@storybook/addon-knobs';

export default { title: 'Accordion' };

export const Panel = () => {
	const panel = document.createElement('epo-panel');
	const label = document.createElement('label');
	label.textContent = 'Text content';
	panel.appendChild(label);
	panel.title = text('title', 'Title');
	return panel;
};

export const Accordion = () => {
	const accordion = document.createElement('epo-accordion');
	const div1 = document.createElement('div');
	div1.textContent = 'Container 1';
	const div2 = document.createElement('div');
	div2.textContent = 'Container 2';
	accordion.appendChild(div1);
	accordion.appendChild(div2);
	accordion.title = text('title', 'Title');
	accordion.expanded = boolean('multiple', false);
	return accordion;
};
export const Multipledecoupled = () => {
	const decoupled = document.createElement('epo-decoupled-panel');
	const div1 = document.createElement('div');
	div1.textContent = 'Panel container';
	decoupled.appendChild(div1);
	decoupled.expanded = boolean('expanded', true);

	return decoupled;
};
