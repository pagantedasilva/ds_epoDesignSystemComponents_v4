import React from 'react';
import { ToggleDoc as Toggle, IPropTypes } from './ToggleDoc';

export default {
	title: 'Form/Toggle',
	component: Toggle,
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
		<Toggle checked={checked} onChange={e => setChecked(e.target.checked)} {...args}>
			Toggle label
		</Toggle>
	);
};
