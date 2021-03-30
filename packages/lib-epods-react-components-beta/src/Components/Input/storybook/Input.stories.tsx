import React, { useState } from 'react';

import { DocInput as Input, IPropTypes } from './InputDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { FormControl } from '../../Form-control';
import { Button } from '../../Button';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

export default {
	title: 'Form/Input',
	component: Input,
	argTypes: {
		clearable: { table: { category: 'Theme and layout' } },
		disabled: { table: { category: 'Theme and layout' } },
		readonly: { table: { category: 'Theme and layout' } },
		size: { table: { category: 'Theme and layout' } },
		iconBefore: { table: { category: 'Theme and layout' } },
		iconAfter: { table: { category: 'Theme and layout' } },
		placeholder: { table: { category: 'Theme and layout' } },
		positive: { table: { category: 'Theme and layout' } },
		error: { table: { category: 'Theme and layout' } },
		type: { table: { category: 'Theme and layout' } },
		value: { table: { category: 'Options' } },
		clearOnEscape: { table: { category: 'Options' } },
		inputMode: { table: { category: 'Options' } },
		pattern: { table: { category: 'Options' } },
		required: { table: { category: 'Options' } },
		autoComplete: { table: { category: 'Options' } },
		autoFocus: { table: { category: 'Options' } },
		max: { table: { category: 'Options' } },
		maxLength: { table: { category: 'Options' } },
		min: { table: { category: 'Options' } },
		onBlur: { table: { category: 'Events' } },
		onChange: { table: { category: 'Events' } },
		onFocus: { table: { category: 'Events' } },
		onKeyDown: { table: { category: 'Events' } },
		onKeyPress: { table: { category: 'Events' } },
		onKeyUp: { table: { category: 'Events' } },
		...getStorybookBaseTableConfig,
		id: { table: { category: 'Input item properties' } },
		...getStorybookFormTableConfig,
		name: { table: { category: 'Input item properties' } },
		inputRef: { table: { category: 'Input item properties' } },
		className: { table: { category: 'Input item properties' } },
		'aria-errormessage': { table: { category: 'Input item properties' } },
		'aria-describedby': { table: { category: 'Input item properties' } },
		'aria-label': { table: { category: 'Input item properties' } },
		'aria-labelledby': { table: { category: 'Input item properties' } },
	},
	parameters: {
		actions: {
			//argTypesRegex: '^on.*',
			//handles: ['mouseover', 'click .btn'],
		},
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = (args: IPropTypes) => {
	const [value, setValue] = useState('Default');
	const myRef = React.createRef();
	return (
		<FormControl
			caption="Optional help text	"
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
				className="w-8-24"
			/>
		</FormControl>
	);
};

export const Base = (args: IPropTypes) => {
	return (
		<div className="d-flex flex-wrap">
			<div className="w-6-24 pr-m">
				<FormControl label={'Default'}>
					<Input {...args} placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Disabled'} disabled>
					<Input {...args} placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Readonly'}>
					<Input {...args} placeholder="Placeholder" aria-label="Real label" readonly />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Error'} error>
					<Input {...args} placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Positive'} positive>
					<Input {...args} placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
		</div>
	);
};
export const Icons = (args: IPropTypes) => {
	return (
		<div className="d-flex flex-wrap">
			<div className="w-6-24 pr-m">
				<FormControl label={'Default'} caption={() => 'With icon'}>
					<Input {...args} placeholder="Placeholder" aria-label="Real label" iconBefore="search" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Disabled'} caption={() => 'With icon'} disabled>
					<Input {...args} placeholder="Placeholder" aria-label="Real label" iconBefore="search" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Readonly'} caption={() => 'With icon'}>
					<Input {...args} placeholder="Placeholder" aria-label="Real label" readonly iconBefore="search" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Error'} caption={() => 'With icon'} error>
					<Input {...args} iconBefore="search" placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Positive'} caption={() => 'With icon'} positive>
					<Input {...args} iconBefore="search" placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
		</div>
	);
};
export const Number = (args: IPropTypes) => {
	return (
		<div className="d-flex flex-wrap">
			<div className="w-6-24 pr-m">
				<FormControl label={'Default'} caption={() => 'Input number'}>
					<Input
						{...args}
						placeholder="Placeholder"
						aria-label="Real label"
						type="number"
						inputMode="numeric"
					/>
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Disabled'} caption={() => 'Input number'} disabled>
					<Input
						{...args}
						placeholder="Placeholder"
						aria-label="Real label"
						type="number"
						inputMode="numeric"
					/>
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Readonly'} caption={() => 'Input number'}>
					<Input
						{...args}
						placeholder="Placeholder"
						aria-label="Real label"
						readonly
						type="number"
						inputMode="numeric"
					/>
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Error'} caption={() => 'Input number'} error>
					<Input
						{...args}
						type="number"
						placeholder="Placeholder"
						aria-label="Real label"
						inputMode="numeric"
					/>
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Positive'} caption={() => 'Input number'} positive>
					<Input
						{...args}
						type="number"
						placeholder="Placeholder"
						aria-label="Real label"
						inputMode="numeric"
					/>
				</FormControl>
			</div>
		</div>
	);
};
export const Password = (args: IPropTypes) => {
	return (
		<div className="d-flex flex-wrap">
			<div className="w-6-24 pr-m">
				<FormControl label={'Default'} caption={() => 'Input password'}>
					<Input {...args} placeholder="Placeholder" aria-label="Real label" type="password" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Disabled'} caption={() => 'Input password'} disabled>
					<Input {...args} placeholder="Placeholder" aria-label="Real label" type="password" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Readonly'} caption={() => 'Input password'}>
					<Input {...args} placeholder="Placeholder" aria-label="Real label" readonly type="password" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Error'} caption={() => 'Input password'} error>
					<Input {...args} type="password" placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Positive'} caption={() => 'Input password'} positive>
					<Input {...args} type="password" placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
		</div>
	);
};
export const Color = (args: IPropTypes) => {
	return (
		<div className="d-flex flex-wrap">
			<div className="w-6-24 pr-m">
				<FormControl label={'Default'} caption={() => 'Input color'}>
					<Input {...args} placeholder="Placeholder" aria-label="Real label" type="color" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Disabled'} caption={() => 'Input color'} disabled>
					<Input {...args} placeholder="Placeholder" aria-label="Real label" type="color" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Readonly'} caption={() => 'Input color'}>
					<Input {...args} placeholder="Placeholder" aria-label="Real label" readonly type="color" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Error'} caption={() => 'Input color'} error>
					<Input {...args} type="color" placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Positive'} caption={() => 'Input color'} positive>
					<Input {...args} type="color" placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
		</div>
	);
};
export const Demo = (args: IPropTypes) => {
	const [value, setValue] = useState('Default');
	return (
		<div className="p-m">
			<Input
				placeholder="Placeholder"
				clearable
				value={value}
				aria-label="Real label"
				onChange={(e: any) => setValue(e.target.value)}
				iconBefore="search"
				className="w-8-24"
			/>
			<p>
				<b>Value: </b> {value}
			</p>
			<Button onClick={() => setValue('Value changed!')}>Change value from external event</Button>
		</div>
	);
};
