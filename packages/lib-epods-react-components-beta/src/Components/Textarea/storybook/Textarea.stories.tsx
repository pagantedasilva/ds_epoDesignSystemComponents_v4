import React, { useEffect } from 'react';

import { DocTextarea as Textarea, IPropTypes } from './TextareaDoc';
import '@epo/css-framework-alpha/lib/index.min.css';
import { FormControl } from '../../Form-control';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
//import { Textarea } from '..';

export default {
	title: 'Form/Textarea',
	component: Textarea,
	argTypes: {
		'aria-label': { table: { disable: true } },
		'aria-describedby': { table: { disable: true } },
		'aria-labelledby': { table: { disable: true } },
		error: { table: { category: 'Theme and layout' } },
		positive: { table: { category: 'Theme and layout' } },
		placeholder: { table: { category: 'Theme and layout' } },
		clearable: { table: { category: 'Theme and layout' } },
		disabled: { table: { category: 'Theme and layout' } },
		readonly: { table: { category: 'Theme and layout' } },
		resizable: { table: { category: 'Theme and layout' } },
		//size: {table: {category: 'Events'}},
		autoFocus: { table: { category: 'Control' } },
		pattern: { table: { category: 'Control' } },
		required: { table: { category: 'Control' } },
		value: { table: { category: 'Control' } },
		onBlur: { table: { category: 'Events' } },
		onChange: { table: { category: 'Events' } },
		onKeyDown: { table: { category: 'Events' } },
		onKeyPress: { table: { category: 'Events' } },
		onKeyUp: { table: { category: 'Events' } },
		onFocus: { table: { category: 'Events' } },
		...getStorybookBaseTableConfig,
		id: { table: { category: 'Input item properties' } },
		name: { table: { category: 'Input item properties' } },
		inputRef: { table: { category: 'Input item properties' } },
		...getStorybookFormTableConfig,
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
	const [value, setValue] = React.useState('');
	const maxChars = 15;

	return (
		<FormControl
			error={value?.length > maxChars}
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
	);
};

export const Disabled = (args: IPropTypes) => (
	<FormControl
		disabled
		label={
			<>
				Textarea: <span className="regular">(optional)</span>
			</>
		}
	>
		<Textarea
			{...args}
			placeholder="Placeholder"
			id="textarea-d"
			value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
		></Textarea>
	</FormControl>
);

export const Error = (args: IPropTypes) => (
	<FormControl
		error
		label={
			<>
				Textarea: <span className="regular">(optional)</span>
			</>
		}
	>
		<Textarea
			{...args}
			placeholder="Placeholder"
			id="textarea-e"
			value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
		></Textarea>
	</FormControl>
);

export const Positive = (args: IPropTypes) => (
	<FormControl
		positive
		label={
			<>
				Textarea: <span className="regular">(optional)</span>
			</>
		}
	>
		<Textarea
			{...args}
			placeholder="Placeholder"
			id="textarea-p"
			value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
		></Textarea>
	</FormControl>
);

export const Readonly = (args: IPropTypes) => (
	<FormControl
		label={
			<>
				Textarea: <span className="regular">(optional)</span>
			</>
		}
	>
		<Textarea
			readonly
			placeholder="Placeholder"
			{...args}
			id="textarea-r"
			value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
		></Textarea>
	</FormControl>
);

export const Resizable = (args: IPropTypes) => (
	<FormControl
		label={
			<>
				Textarea: <span className="regular">(optional)</span>
			</>
		}
	>
		<Textarea
			resizable
			placeholder="Placeholder"
			{...args}
			id="textarea-r"
			value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
		></Textarea>
	</FormControl>
);
