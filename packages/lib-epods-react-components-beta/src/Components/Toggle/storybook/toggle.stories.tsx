import React from 'react';
import { Toggle } from '..';
import { IPropTypes } from './ToggleDoc';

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
	const [checked, setChecked] = React.useState(true);
	return (
		<Toggle {...args} checked={checked} onChange={e => setChecked(e.target.checked)}>
			Toggle label
		</Toggle>
	);
};

export const Error = (args: IPropTypes) => {
	const [checked, setChecked] = React.useState(true);
	return (
		<Toggle
			error
			{...args}
			aria-label="Toggle label"
			checked={checked}
			onChange={e => setChecked(e.target.checked)}
		>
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
