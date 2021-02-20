import React from 'react';
import { ToggleDoc as Toggle, IPropTypes } from './ToggleDoc';

export default {
	title: 'Form/Toggle',
	component: Toggle,
	argsType: {
		checked: { table: { category: 'Status' } },
		disabled: { table: { category: 'Status' } },
		error: { table: { category: 'Status' } },
		children: { table: { category: 'Content' } },
		labelPlacement: { table: { category: 'Content' } },
		autoFocus: { table: { category: 'Control' } },
		required: { table: { category: 'Control' } },
		onBlur: { table: { category: 'Events' } },
		onChange: { table: { category: 'Events' } },
		onFocus: { table: { category: 'Events' } },
		onMouseDown: { table: { category: 'Events' } },
		onMouseEnter: { table: { category: 'Events' } },
		onMouseLeave: { table: { category: 'Events' } },
        'aria-attrs': { table: { category: 'Generic attributes' } },
        'data-attrs': { table: { category: 'Generic attributes' } },
        id: { table: { category: 'Generic attributes' } },
        className: { table: { category: 'Generic attributes' } },
        HtmlKey: { table: { category: 'Generic attributes' } },
        HtmlRef: { table: { category: 'Generic attributes' } },
        HtmlTitle: { table: { category: 'Generic attributes' } },
        name: { table: { category: 'Generic attributes' } },
        tabIndex: { table: { category: 'Generic attributes' } },
		inputRef: { table: { category: 'Generic attributes' } },
	},
	parameters: {
		docs: {
			description: {
				component:
					'',
			},
		},
	},
};

export const Default = (args: IPropTypes) => {
	return <Toggle {...args}>Toggle label</Toggle>;
};

export const Error = (args: IPropTypes) => {
	return (
		<Toggle error {...args}>
			Toggle label
		</Toggle>
	);
};

export const Disabled = (args: IPropTypes) => {
	return (
		<>
			<Toggle {...args} disabled>
				Toggle label
			</Toggle>
			<Toggle {...args} checked disabled>
				Toggle label
			</Toggle>
		</>
	);
};

export const Playground = (args: IPropTypes) => {
	const [checked, setChecked] = React.useState(false);
	return (
		<Toggle checked={checked} aria-attr="test-attr" onChange={(e: any) => setChecked(e.target.checked)} {...args}>
			Toggle label
		</Toggle>
	);
};
