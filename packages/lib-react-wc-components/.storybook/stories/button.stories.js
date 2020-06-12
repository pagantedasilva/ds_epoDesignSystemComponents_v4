import { text, boolean, select } from '@storybook/addon-knobs';

export default { title: 'Button' };

export const primaryButton = () => {
	const btn = document.createElement('epo-button');
	const label = 'theme';
	const options = ['large primary', 'normal primary', 'small primary'];
	const defaultValue = 'normal primary';
	const value = select(label, options, defaultValue);
	btn.theme = value;
	btn.text = text('text', 'Primary button');
	btn.disabled = boolean('disabled', false);
	btn.isLoading = boolean('isLoading', false);
	btn.ariaLabel = text('ariaLabel', 'PrimaryButton');
	btn.isSelected = boolean('isSelected', false);

	btn.iconBefore = text('iconBefore', '');
	btn.iconAfter = text('iconAfter', '');
	btn.name = text('name', 'btn_name');
	btn.noMargin = boolean('noMargin', false);
	btn.noPadding = boolean('noPadding', false);

	return btn;
};

export const secondaryButton = () => {
	const btn = document.createElement('epo-button');
	const label = 'theme';
	const options = ['large secondary', 'normal secondary', 'small secondary'];
	const defaultValue = 'normal secondary';
	const value = select(label, options, defaultValue);
	btn.theme = value;
	btn.text = text('text', 'Secondary button');
	btn.disabled = boolean('disabled', false);
	btn.isLoading = boolean('isLoading', false);
	btn.ariaLabel = text('ariaLabel', 'SecondaryButton');
	btn.isSelected = boolean('isSelected', false);

	btn.iconBefore = text('iconBefore', '');
	btn.iconAfter = text('iconAfter', '');
	btn.name = text('name', 'btn_name');
	btn.noMargin = boolean('noMargin', false);
	btn.noPadding = boolean('noPadding', false);

	return btn;
};

export const tertiaryButton = () => {
	const btn = document.createElement('epo-button');
	const label = 'theme';
	const options = ['large tertiary', 'normal tertiary', 'small tertiary'];
	const defaultValue = 'normal tertiary';
	const value = select(label, options, defaultValue);
	btn.theme = value;
	btn.text = text('text', 'Tertiary button');
	btn.disabled = boolean('disabled', false);
	btn.isLoading = boolean('isLoading', false);
	btn.ariaLabel = text('ariaLabel', 'TertiaryButton');
	btn.isSelected = boolean('isSelected', false);

	btn.iconBefore = text('iconBefore', '');
	btn.iconAfter = text('iconAfter', '');
	btn.name = text('name', 'btn_name');
	btn.noMargin = boolean('noMargin', false);
	btn.noPadding = boolean('noPadding', false);

	return btn;
};

export const buttonTooltip = () => {
	const btnTooltip = document.createElement('epo-button');
	btnTooltip.theme = 'large primary';
	btnTooltip.text = 'Hover here!';

	const tooltip = {
		content: text('content', 'Tooltips display short messages'),
		position: text('position', 'right'),
		iconBefore: text('iconBefore', 'search'),
		iconAfter: text('iconAfter', 'warning'),
	};
	btnTooltip.tooltip = tooltip;
	return btnTooltip;
};
