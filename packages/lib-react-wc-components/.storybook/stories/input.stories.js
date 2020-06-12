import { text, boolean } from '@storybook/addon-knobs';

export default { title: 'Input' };

export const Input = () => {
	const input = document.createElement('epo-input');
	input.id = 'input-eg';
	input.placeholder = text('placeholder', 'Placeholder');
	input.setAttribute('value', text('value', 'Car'));
	input.iconAfter = text('iconAfter', '');
	input.iconBefore = text('iconBefore', '');
	input.size = text('size', 'compact');
	input.label = text('label', 'Label');
	input.caption = text('caption', 'Help text');
	input.required = boolean('required', false);
	input.clearable = boolean('clearable', false);

	setTimeout(() => {
		document.getElementById('input-eg').onChange = e => {
			input.value = e.target.vlaue;
		};
	}, 500);

	return input;
};

export const InputStatus = () => {
	const input = document.createElement('epo-input');

	input.error = boolean('error', false);
	input.positive = boolean('positive', false);

	input.errorMessage = text('error-message', 'Error msg');

	return input;
};
