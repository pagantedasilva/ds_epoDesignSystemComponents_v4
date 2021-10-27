import React, { useState } from 'react';

import { Input, IPropTypes } from './InputDoc';
import { FormControl } from '../../Form-control';
import { Button } from '../../Button';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Forms/Input',
	component: Input,
	argTypes: {
		clearable: { table: { category: 'Theme and layout' } },
		disabled: { table: { category: 'Theme and layout' } },
		readOnly: { table: { category: 'Theme and layout' } },
		iconBefore: { table: { category: 'Theme and layout' } },
		iconAfter: { table: { category: 'Theme and layout' } },
		placeholder: { table: { category: 'Theme and layout' }, defaultValue: 'Placeholder' },
		positive: { table: { category: 'Theme and layout' } },
		error: { table: { category: 'Theme and layout' } },
		warning: { table: { disable: true } },
		size: {
			table: { category: 'Theming and layout' },
			control: { type: 'radio' },
			options: ['mini', 'compact', 'default', 'large'],
		},
		type: { table: { category: 'Theme and layout' }, options: ['text', 'number', 'password', 'color'] },
		value: { table: { disable: true } },
		clearOnEscape: { table: { disable: true } },
		inputMode: { table: { disable: true } },
		pattern: { table: { disable: true } },
		required: { table: { disable: true } },
		autoComplete: { table: { disable: true } },
		autoFocus: { table: { disable: true } },
		max: { table: { disable: true } },
		maxLength: { table: { disable: true } },
		min: { table: { disable: true } },
		onBlur: { table: { disable: true } },
		onChange: { table: { disable: true } },
		onFocus: { table: { disable: true } },
		onKeyDown: { table: { disable: true } },
		onKeyPress: { table: { disable: true } },
		onKeyUp: { table: { disable: true } },
		inputRef: { table: { disable: true } },
		'aria-errormessage': { table: { disable: true } },
		'aria-describedby': { table: { disable: true } },
		'aria-label': { table: { disable: true } },
		'aria-labelledby': { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		key: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
	},
	parameters: {
		docs: {
			source: {
				type: 'code',
				code: `export const Example = ({ error, positive, disabled, ...args }: IExampleTypes) => {
	const [value, setValue] = useState('Default');
	const myRef = React.createRef();
	return (
		<div
			className="p-xs my-0"
			style={{
				width: '40rem',
			}}
		>
			<FormControl
				caption="Optional help text	"
				error={error}
				positive={positive}
				disabled={disabled}
				label={
					<>
						Input example <span className="regular">(optional)</span>
					</>
				}
			>
				<Input
					{...args}
					inputRef={myRef}
					tabIndex={0}
					name="name"
					id="id-input"
					data-test="test"
					value={value}
					aria-label="Real label"
					onChange={(e: any) => {
						setValue(e.target.value);
						console.log(myRef);
					}}
				/>
			</FormControl>
		</div>
	);
};`,
			},
			page: () => (
				<div className="docstable">
					<style>{playgroundStyles}</style>
					{/* <Title />
			<Subtitle />
			<Description /> */}
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
					{/* <Stories /> */}
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({ error, positive, disabled, size, ...args }: IPropTypes) => {
	const [value, setValue] = useState('Default');
	const myRef = React.createRef();
	return (
		<div
			className="p-xs my-0"
			style={{
				width: '40rem',
			}}
		>
			<FormControl
				caption="Optional help text	"
				error={error}
				positive={positive}
				disabled={disabled}
				size={size}
				label={
					<>
						Input example <span className="regular">(optional)</span>
					</>
				}
			>
				<Input
					{...args}
					inputRef={myRef}
					tabIndex={0}
					name="name"
					id="id-input"
					data-test="test"
					value={value}
					size={size}
					aria-label="Real label"
					onChange={(e: any) => {
						setValue(e.target.value);
						console.log(myRef);
					}}
				/>
			</FormControl>
		</div>
	);
};
