import React, { useState } from 'react';

import { Input, IPropTypes } from './InputDoc';
import { FormControl } from '../../Form-control';
import { Button } from '../../Button';
import { Input as _Input } from '../';
import { Input as BaseInput, InputProps } from '../base';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea } from '../../Textarea';
import { useStyletron } from '../../../Themes';

export default {
	title: 'Form/Input',
	component: Input,
	argTypes: {
		clearable: { table: { category: 'Theme and layout' } },
		disabled: { table: { category: 'Theme and layout' } },
		readOnly: { table: { category: 'Theme and layout' } },
		size: {
			table: { category: 'Theme and layout' },
			control: { type: 'radio', options: ['mini', 'compact', 'default', 'large'] },
			defaultValue: 'default',
		},
		iconBefore: { table: { category: 'Theme and layout' } },
		iconAfter: { table: { category: 'Theme and layout' } },
		placeholder: { table: { category: 'Theme and layout' } },
		positive: { table: { category: 'Theme and layout' } },
		warning: { table: { category: 'Theme and layout' } },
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
			<Input size={args.size}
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
				{...args}
			/>
		</FormControl>
	);
};

export const Base = (args: IPropTypes) => {
	return (
		<div className="d-flex flex-wrap">
			<div className="w-6-24 pr-m">
				<FormControl label={'Default'}>
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Disabled'} disabled>
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'ReadOnly'}>
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" readOnly />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Error'} error caption="Error Message">
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Positive'} positive>
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Warning'}>
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" warning />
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
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" iconBefore="search" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Disabled'} caption={() => 'With icon'} disabled>
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" iconBefore="search" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'ReadOnly'} caption={() => 'With icon'}>
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" readOnly iconBefore="search" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Error'} caption={() => 'With icon'} error>
					<Input size={args.size} iconBefore="search" placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Positive'} caption={() => 'With icon'} positive>
					<Input size={args.size} iconBefore="search" placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Warning'} warning caption={() => 'With icon'}>
					<Input size={args.size} iconBefore="search" placeholder="Placeholder" aria-label="Real label" warning />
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
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" type="number" inputMode="numeric" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Disabled'} caption={() => 'Input number'} disabled>
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" type="number" inputMode="numeric" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'ReadOnly'} caption={() => 'Input number'}>
					<Input size={args.size}
						placeholder="Placeholder"
						aria-label="Real label"
						readOnly
						type="number"
						inputMode="numeric"
					/>
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Error'} caption={() => 'Input number'} error>
					<Input size={args.size} type="number" placeholder="Placeholder" aria-label="Real label" inputMode="numeric" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Positive'} caption={() => 'Input number'} positive>
					<Input size={args.size} type="number" placeholder="Placeholder" aria-label="Real label" inputMode="numeric" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Warning'} warning caption={() => 'Input number'}>
					<Input size={args.size}
						type="number"
						placeholder="Placeholder"
						aria-label="Real label"
						inputMode="numeric"
						warning
					/>
				</FormControl>
			</div>
		</div>
	);
};
export const Password = (args: IPropTypes) => {
	const [value, setValue] = React.useState('1234');
	return (
		<div className="d-flex flex-wrap">
			<div className="w-6-24 pr-m">
				<FormControl label={'Default'} caption={() => 'Input password'}>
					<Input size={args.size}
						// we need an unique id for password input for FormControl to
						// correctly associate the label
						id="input-1"
						placeholder="Placeholder"
						onChange={event => setValue(event.currentTarget.value)}
						type="password"
						value={value}
					/>
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Disabled'} caption={() => 'Input password'} disabled>
					<Input size={args.size}
						// we need an unique id for password input for FormControl to
						// correctly associate the label
						id="input-2"
						placeholder="Placeholder"
						type="password"
					/>
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'ReadOnly'} caption={() => 'Input password'}>
					<Input size={args.size}
						// we need an unique id for password input for FormControl to
						// correctly associate the label
						id="input-3"
						placeholder="Placeholder"
						readOnly
						type="password"
					/>
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Error'} caption={() => 'Input password'} error>
					<Input size={args.size}
						// we need an unique id for password input for FormControl to
						// correctly associate the label
						id="input-4"
						type="password"
						placeholder="Placeholder"
					/>
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Positive'} caption={() => 'Input password'} positive>
					<Input size={args.size}
						// we need an unique id for password input for FormControl to
						// correctly associate the label
						id="input-5"
						type="password"
						placeholder="Placeholder"
					/>
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Warning'} warning caption={() => 'Input password'}>
					<Input size={args.size}
						// we need an unique id for password input for FormControl to
						// correctly associate the label
						id="input-6"
						type="password"
						placeholder="Placeholder"
						warning
					/>
				</FormControl>
			</div>
		</div>
	);
};
export const Colour = (args: IPropTypes) => {
	return (
		<div className="d-flex flex-wrap">
			<div className="w-6-24 pr-m">
				<FormControl label={'Default'} caption={() => 'Input color'}>
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" type="color" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Disabled'} caption={() => 'Input color'} disabled>
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" type="color" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'ReadOnly'} caption={() => 'Input color'}>
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" readOnly type="color" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Error'} caption={() => 'Input color'} error>
					<Input size={args.size} type="color" placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Positive'} caption={() => 'Input color'} positive>
					<Input size={args.size} type="color" placeholder="Placeholder" aria-label="Real label" />
				</FormControl>
			</div>
			<div className="w-6-24 pr-m">
				<FormControl label={'Warning'} warning caption={() => 'Input color'}>
					<Input size={args.size} type="color" placeholder="Placeholder" aria-label="Real label" warning />
				</FormControl>
			</div>
		</div>
	);
};
export const Demo = (args: IPropTypes) => {
	const [value, setValue] = useState('Default');
	return (
		<div className="p-m">
			<Input size={args.size}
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

export const CaptionOptions = (args: IPropTypes) => {
	return (
		<div className="d-flex flex-wrap">
			<div className="w-24-24 pr-m">
				<FormControl
					label={'Default'}
					caption="Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption "
				>
					<Input size={args.size} placeholder="Placeholder" aria-label="Real label" className="w-3-24" />
				</FormControl>
			</div>
			<div className="w-12-24 pr-m">
				<FormControl
					label={'Disabled'}
					caption="Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption Caption "
					caption-props={{ className: 'd-inline ml-m' }}
				>
					<Input size={args.size}
						placeholder="Placeholder"
						aria-label="Real label"
						className="w-3-24 d-inline-block"
						disabled
					/>
				</FormControl>
			</div>
		</div>
	);
};

export const RefOverrides = () => {
	const myRef = React.createRef();
	const myIRef = React.createRef<HTMLInputElement>();
	const [value, setValue] = useState<any>('');
	const [ivalue, setIValue] = useState('');

	const [css, theme] = useStyletron();

	const f = function (k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	return (
		<div>
			<div
				style={{
					padding: '16px',
				}}
			>
				<_Input
					ref={myRef}
					overrides={{
						Root: {
							style: {
								height: '64px',
								minWidth: '100%',
							},
						},
						Input: {
							style: {
								fontSize: 'var(--epods--font-size-h2)',
							},
						},
					}}
					placeholder="Type a title"
					inputRef={myIRef}
					value={ivalue}
					aria-label="Real label"
					onChange={(e: any) => {
						setIValue(e.target.value);
					}}
					className="w-8-24"
				/>
			</div>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setValue(
							'Check console log \n -------------------------\n\n ' +
							JSON.stringify(myRef, f, 4) +
							'\n inputRef \n -------------------------\n\n ' +
							JSON.stringify(myIRef, f, 4),
						);
						console.log('myRef :: ', myRef);
						console.log('myIRef :: ', myIRef);
					}}
				>
					Press to get the REF
				</Button>

				<FormControl label="Ref result">
					<Textarea
						id="ref"
						readOnly
						value={value}
						className={`mb-l ${css({ minHeight: '200px' })}`}
					></Textarea>
				</FormControl>

				<FormControl label="Override">
					<Textarea
						id="override"
						readOnly
						className={css({ minHeight: '300px' })}
						value={JSON.stringify(
							{
								Root: {
									style: {
										height: '64px',
										minWidth: '100%',
									},
								},
								Input: {
									style: {
										fontSize: 'var(--epods--font-size-h2)',
									},
								},
							},
							null,
							4,
						)}
					></Textarea>
				</FormControl>
			</div>
		</div>
	);
};

export const BaseComponent = (args: InputProps) => {
	const [value, setValue] = React.useState('Default text');

	return (
		<FormControl label={'Baseweb input with DS styling on it'} caption="Optional help text" className="w-16-24">
			<BaseInput
				clearable
				value={value}
				onChange={event => setValue(event.currentTarget.value)}
				aria-label="Base input"
				{...args}
			/>
		</FormControl>
	);
};
