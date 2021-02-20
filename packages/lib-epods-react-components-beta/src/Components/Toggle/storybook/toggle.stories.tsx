import React from 'react';
import { ToggleDoc as Toggle, IPropTypes } from './ToggleDoc';

export default {
	title: 'Form/Toggle',
	component: Toggle,
	argsType: {
		autoFocus: { table: { category: 'Control' } },
		checked: { table: { category: 'Control' } },
		children: { table: { category: 'Content' } },
		disabled: { table: { category: 'Control' } },
		error: { table: { category: 'Control' } },
		labelPlacement: { table: { category: 'Control' } },
		required: { table: { category: 'Control' } },
		onBlur: { table: { category: 'Events' } },
		onChange: { table: { category: 'Events' } },
		onFocus: { table: { category: 'Events' } },
		onMouseDown: { table: { category: 'Events' } },
		onMouseEnter: { table: { category: 'Events' } },
		onMouseLeave: { table: { category: 'Events' } },
        'aria-attrs': { table: { category: 'Element attributes' } },
        'data-attrs': { table: { category: 'Element attributes' } },
        id: { table: { category: 'Element attributes' } },
        className: { table: { category: 'Element attributes' } },
        HtmlKey: { table: { category: 'Element attributes' } },
        HtmlRef: { table: { category: 'Element attributes' } },
        HtmlTitle: { table: { category: 'Element attributes' } },
        name: { table: { category: 'Element attributes' } },
        tabIndex: { table: { category: 'Element attributes' } },
		inputRef: { table: { category: 'Element attributes' } },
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
		<Toggle checked={checked} aria-attr="test-attr" onChange={e => setChecked(e.target.checked)} {...args}>
			Toggle label
		</Toggle>
	);
};
