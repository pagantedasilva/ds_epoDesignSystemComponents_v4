import React, { useEffect } from 'react';

import { DocTextarea as Textarea, IPropTypes } from './TextareaDoc';
import '@epo/css-framework/lib/index.min.css';
import { FormControl } from '../../Form-control';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { Textarea as _Textarea } from '..';
import { Button } from '../../Button';
import { useStyletron } from '../../../Themes';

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
		readOnly: { table: { category: 'Theme and layout' } },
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
	const maxChars = 50;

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
				placeholder="Placeholder"
				// we need an unique id for texarea for FormControl to
				// correctly associate the label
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
			placeholder="Placeholder"
			// we need an unique id for texarea for FormControl to
			// correctly associate the label
			id="textarea-d"
			value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
		></Textarea>
	</FormControl>
);

export const Error = (args: IPropTypes) => (
	<FormControl
		error
		caption="Error Message"
		label={
			<>
				Textarea: <span className="regular">(optional)</span>
			</>
		}
	>
		<Textarea
			placeholder="Placeholder"
			// we need an unique id for texarea for FormControl to
			// correctly associate the label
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
			placeholder="Placeholder"
			// we need an unique id for texarea for FormControl to
			// correctly associate the label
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
			readOnly
			placeholder="Placeholder"
			// we need an unique id for texarea for FormControl to
			// correctly associate the label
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
			// we need an unique id for texarea for FormControl to
			// correctly associate the label
			id="textarea-r"
			value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
		></Textarea>
	</FormControl>
);

export const RefOverrides = () => {
	const myRef = React.createRef();
	const myIRef = React.createRef<HTMLInputElement>();
	const [value, setValue] = React.useState<any>('');
	const [svalue, setSValue] = React.useState([20]);

	const [css, theme] = useStyletron();

	const f = function(k: any, v: any) {
		return k && v && typeof v !== 'number' ? '' + v : v;
	};

	const text = 'User communication coming from the system or from another user, i.e., inbox message';

	return (
		<div>
			<div
				style={{
					padding: '1.6rem',
					width: '50rem',
				}}
			>
				<FormControl label="Label:">
					<_Textarea
						ref={myRef}
						resizable
						placeholder="Placeholder"
						id="textarea-r"
						overrides={{
							InputContainer: {
								style: ({ $isFocused }) => {
									const bs = $isFocused ? {} : { boxShadow: '0 0 1.2rem -0.6rem black inset' };
									return {
										...bs,
										background: '#f2f2f2',
									};
								},
							},
						}}
						value="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
					></_Textarea>
				</FormControl>
			</div>
			<div className="m-xl p-l border rounded">
				<Button
					className="mb-l"
					onClick={() => {
						setValue('Check console log \n -------------------------\n ' + JSON.stringify(myRef, f, 4));
						console.log('myRef :: ', myRef);
					}}
				>
					Press to get the REF
				</Button>
				<FormControl label="Ref result">
					<Textarea
						id="ref"
						readOnly
						value={value}
						className={`mb-l ${css({ minHeight: '20rem' })}`}
					></Textarea>
				</FormControl>

				<FormControl label="Override">
					<Textarea
						id="override"
						readOnly
						className={css({ minHeight: '30rem' })}
						value={`{
	InputContainer: {
		style: ({ $isFocused }) => {
			const bs = $isFocused ? {} : { boxShadow: '0 0 1.2rem -0.6rem black inset' };
			return {
				...bs,
				background: '#f2f2f2',
			};
		},
	},
}`}
					></Textarea>
				</FormControl>
			</div>
		</div>
	);
};
