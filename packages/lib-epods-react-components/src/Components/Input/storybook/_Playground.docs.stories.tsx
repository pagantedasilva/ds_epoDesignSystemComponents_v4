import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Input, InputProps } from '..';
import { argTypes } from './config/argTypes';

export default {
	title: 'Forms/Input',
	component: Input,
	argTypes: argTypes,
	parameters: {
		docs: {
			source: {
				type: 'code',
				code: `export const Example = ({ error, positive, disabled, warning, ...args }: IExampleTypes) => {
	const [value, setValue] = useState('Default');
	const myRef = React.createRef();
	return (
		<div
			className="p-xs my-0"
			style={{
				width: '400px',
			}}
		>
			<FormControl
				caption="Optional help text	"
				error={error}
				positive={positive}
				warning={warning}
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
					warning={warning}
					disabled={disabled}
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
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({ error, positive, disabled, size, warning, ...args }: InputProps) => {
	const [value, setValue] = useState('Default');
	const myRef = React.createRef();
	return (
		<div
			className="p-xs my-0"
			style={{
				width: '400px',
			}}
		>
			<FormControl
				caption="Optional help text"
				error={error}
				positive={positive}
				disabled={disabled}
				warning={warning}
				size={size}
				label={
					<>
						Input example <span className="regular">(optional)</span>
					</>
				}
			>
				<Input
					{...args}
					ref={myRef}
					tabIndex={0}
					name="name"
					id="id-input"
					data-test="test"
					value={value}
					size={size}
					aria-label="Real label"
					warning={warning}
					disabled={disabled}
					onChange={(e: any) => {
						setValue(e.target.value);
						console.log(myRef);
					}}
				/>
			</FormControl>
		</div>
	);
};
