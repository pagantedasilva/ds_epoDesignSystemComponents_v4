import React from 'react';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { ToggleDoc as Toggle, IPropTypes } from './ToggleDoc';

export default {
	title: 'Form/Toggle',
	component: Toggle,
	argTypes: {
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
		onMouseUp: { table: { category: 'Events' } },
		onMouseEnter: { table: { category: 'Events' } },
		onMouseLeave: { table: { category: 'Events' } },
		...getStorybookBaseTableConfig,
		id: { table: { category: 'Input item properties' } },
		...getStorybookFormTableConfig,
		inputRef: { table: { category: 'Input item properties' } },
	},
	parameters: {
		docs: {
			description: {
				component: '',
			},
		},
	},
};

export const Default = (onChange, checked, args: IPropTypes) => {
	const [isChecked, setChecked] = React.useState(false);
	return (
		<Toggle checked={isChecked} onChange={(e: any) => setChecked(e.target.checked)}>
			Toggle label
		</Toggle>
	);
};

export const Error = ({ error = true, ...args }: any) => {
	return (
		<>
			<p>
				<Toggle error>Toggle label</Toggle>
			</p>
			<p>
				<Toggle error checked>
					Toggle label
				</Toggle>
			</p>
		</>
	);
};

export const Disabled = (args: IPropTypes) => {
	return (
		<>
			<p>
				<Toggle disabled>Toggle label</Toggle>
			</p>
			<p>
				<Toggle checked disabled>
					Toggle label
				</Toggle>
			</p>
		</>
	);
};

export const InnerLabels = (onChange, checked, args: IPropTypes) => {
	const [isChecked, setChecked] = React.useState(false);
	return (
		<Toggle checked={isChecked} onChange={(e: any) => setChecked(e.target.checked)} innerLabels={['On', 'Off']}>
			Toggle label
		</Toggle>
	);
};

export const HiddenLabel = (onChange, checked, args: IPropTypes) => {
	const [isChecked, setChecked] = React.useState(false);
	return (
		<Toggle checked={isChecked} onChange={(e: any) => setChecked(e.target.checked)}>
			<span className="sr-only">Toggle label</span>
		</Toggle>
	);
};
