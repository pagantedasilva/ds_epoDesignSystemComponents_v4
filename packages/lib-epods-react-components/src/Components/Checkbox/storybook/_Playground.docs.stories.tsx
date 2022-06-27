import React, { useState } from 'react';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Checkbox, CheckboxProps } from '..';
export default {
	title: 'Forms/Checkbox',
	component: Checkbox,
	argTypes: {
		checked: {
			description: "Renders component in checked state",
			table: { disable: true }
		},
		disabled: {
			description: "Renders component in disabled state",
			table: { category: 'Status' }
		},
		error: {
			description: "Renders component in error state",
			table: { category: 'Status' }
		},
		isIndeterminate: {
			description: "Renders component in indeterminate state",
			table: { category: 'Status' }
		},
		size: {
			description: "",
			table: { category: 'Theme and layout' },
			control: {
				type: 'select',
				options: ['mini', 'compact', 'default', 'large'],
				defaultValue: 'default'
			},
		},
		checkmarkIcon: {
			description: "",
			table: { disable: true }
		},
		checkmarkIconActive: {
			description: "",
			table: { disable: true }
		},
		labelPlacement: {
			description: "Determines how to position the label relative to the checkbox",
			table: { disable: true }
		},
		children: {
			description: "Label for the checkbox",
			table: { disable: true }, defaultValue: 'Checkbox label'
		},
		description: {
			table: { disable: true },
			defaultValue: 'Optional text',
		},
		autoFocus: {
			description: "Sets the focus in the element on the first mount",
			table: { disable: true }
		},
		onBlur: {
			description: "Calls an onBlur event",
			table: { disable: true }
		},
		onChange: {
			description: "Calls an onChange event",
			table: { disable: true }
		},
		onFocus: {
			description: "Calls an onFocus event",
			table: { disable: true }
		},
		onMouseDown: {
			description: "Calls an onMouseDown event",
			table: { disable: true }
		},
		onMouseUp: {
			description: "Calls an onMouseUp event",
			table: { disable: true }
		},
		onMouseEnter: {
			description: "Calls an onMouseEnter event",
			table: { disable: true }
		},
		onMouseLeave: {
			description: "Calls an onMouseLeave event",
			table: { disable: true }
		},
		required: {
			description: "Renders component in required state",
			table: { disable: true }
		},
		title: {
			description: "",
			table: { disable: true }
		},
		inputRef: {
			description: "A reference to access an input element",
			table: { disable: true }
		},
		// -----------------------------------
		id: {
			description: "",
			table: { disable: true }
		},
		ref: {
			description: "",
			table: { disable: true }
		},
		className: {
			description: "",
			table: { disable: true }
		},
		'root-ref': {
			description: "",
			table: { disable: true }
		},
		'root-role': {
			description: "",
			table: { disable: true }
		},
		'root-tabindex': {
			description: "",
			table: { disable: true }
		},
		'root-props': {
			description: "",
			table: { disable: true }
		},
		name: {
			description: "",
			table: { disable: true }
		},
		tabIndex: {
			description: "",
			table: { disable: true }
		},
		'input-props': {
			description: "",
			table: { disable: true }
		},
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const Playground = ({ children = 'Checkbox label', description = 'Optional text', size, ...args }: CheckboxProps) => {
	const [value, setValue] = useState(false);
	return (
		<div
			className="p-m my-0"
			style={{
				width: 'fit-content',
			}}
		>
			<Checkbox
				{...args}
				aria-label="Checkbox label"
				data-attr="custom attr"
				description={description}
				checked={value}
				size={size}
				onChange={(e: any) => {
					setValue(e.target.checked);
					args.onChange && args.onChange(e);
				}}
			>
				{children}
			</Checkbox>
		</div>
	);
};
