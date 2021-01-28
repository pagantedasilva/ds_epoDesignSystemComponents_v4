import React from 'react';
import { ToggleDoc as Toggle, IPropTypes } from './ToggleDoc';

export default {
	title: 'Components/Form/Toggle',
	component: Toggle,
	parameters: {
		docs: {
			description: {
				component:
					'Toggle allows users to make a choice between two states. When the user actions the Toogle, it will trigger the state change. If you need a submit operation before triggering the action, use Checkbox instead. If you need to switch between 2 different options (i.e.; grid display or list display), use a Button group instead.',
			},
		},
	},
};

export const Default = (args: IPropTypes) => {
	return (
		<Toggle spacing="" {...args}>
			Toggle label
		</Toggle>
	);
};

export const Error = (args: IPropTypes) => {
	return (
		<Toggle error {...args} aria-label="Toggle label">
			Toggle label
		</Toggle>
	);
};

export const Disabled = (args: IPropTypes) => {
	return (
		<>
			<Toggle {...args} aria-label="Toggle label" disabled>
				Toggle label
			</Toggle>
			<Toggle {...args} checked aria-label="Toggle label" disabled>
				Toggle label
			</Toggle>
		</>
	);
};

export const Playground = (args: IPropTypes) => {
	const [checked, setChecked] = React.useState(false);
	return (
		<Toggle checked={checked} onChange={e => setChecked(e.target.checked)} {...args}>
			Toggle label
		</Toggle>
	);
};
