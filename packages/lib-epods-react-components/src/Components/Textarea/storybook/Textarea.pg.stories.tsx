import React, { useEffect } from 'react';

import { FormControl } from '../../Form-control';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea, TextareaProps } from '..';
import { IPropTypes } from './TextareaDoc';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
	title: 'Drupal/Forms/Textarea',
	component: Textarea,
	argTypes: {
		'aria-label': { table: { disable: true } },
		'aria-describedby': { table: { disable: true } },
		'aria-labelledby': { table: { disable: true } },
		error: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
		positive: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
		placeholder: { table: { disable: true } },
		clearable: { table: { disable: true } },
		disabled: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
		readOnly: { table: { category: 'Theme and layout' }, control: { type: 'boolean' } },
		resizable: { table: { category: 'Theme and layout' } },
		//size: {table: {category: 'Events'}},
		size: {
			table: { category: 'Theming and layout' },
			control: { type: 'radio' },
			options: ['mini', 'compact', 'default', 'large'],
		},
		autoFocus: { table: { disable: true } },
		pattern: { table: { disable: true } },
		required: { table: { disable: true } },
		value: { table: { disable: true } },
		onBlur: { table: { disable: true } },
		onChange: { table: { disable: true } },
		onKeyDown: { table: { disable: true } },
		onKeyPress: { table: { disable: true } },
		onKeyUp: { table: { disable: true } },
		onFocus: { table: { disable: true } },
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
				code: `export const Example = ({ error, disabled, positive, ...args }: IExampleTypes) => {
	const [value, setValue] = React.useState('');
	const maxChars = 50;
	return (
		<div className="p-xs my-0">
			<FormControl
				error={error || value?.length > maxChars}
				disabled={disabled}
				positive={positive}
				label={
					<>
						Textarea: <span className="regular">(optional)</span>
					</>
				}
				caption={() => (
					<>
						Counter: {value?.length} / {maxChars}
					</>
				)}
			>
				<Textarea
					{...args}
					placeholder="Placeholder"
					id="textarea"
					value={value}
					onChange={(e: any) => setValue(e.target.value)}
				></Textarea>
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

export const PlaygroundLite = ({ error, disabled, positive, size, ...args }: IPropTypes) => {
	const [value, setValue] = React.useState('');
	const maxChars = 50;
	return (
		<div className="p-xs my-0">
			<FormControl
				error={error || value?.length > maxChars}
				disabled={disabled}
				positive={positive}
				size={size}
				label={
					<>
						Textarea: <span className="regular">(optional)</span>
					</>
				}
				caption={() => (
					<>
						Counter: {value?.length} / {maxChars}
					</>
				)}
			>
				<Textarea
					{...args}
					size={size}
					disabled={disabled}
					placeholder="Placeholder"
					id="textarea"
					value={value}
					onChange={(e: any) => setValue(e.target.value)}
				></Textarea>
			</FormControl>
		</div>
	);
};
