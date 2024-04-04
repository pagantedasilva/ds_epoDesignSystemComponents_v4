import React, { useState } from 'react';
import { FormControl } from '../../Form-control';
import { Dropdown, DropdownProps } from '..';
import { useStyletron } from '../../../Themes';
import { Value } from '../types';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Link } from '../../Link';

import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';

export default {
	title: 'Forms/Dropdown',
	component: Dropdown,
	argTypes: argTypes,
	args: {
		story: 'prod',
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
	},
};

export const PlaygroundLite = ({ positive, error, disabled, size, ...args }: DropdownProps) => {
	const [value, setValue] = useState<Value>([{ label: 'Azure', id: '#F0FFFF' }]);
	const [css, theme] = useStyletron();
	const options = [
		// { label: 'AntiqueWhite', id: '#FAEBD7' },
		// { separator: true, disabled: true },
		// { label: 'Aqua', id: '#00FFFF' },
		// { label: 'Aquamarine', id: '#7FFFD4' },
		// { label: 'Azure', id: '#F0FFFF' },
		// { label: 'Beige', id: '#F5F5DC' },
	];
	return (
		<div
			className="p-xs my-0"
			style={{
				width: '400px',
				height: '300px',
			}}
		>
			<FormControl
				disabled={disabled}
				error={error}
				positive={positive}
				size={size}
				caption="Optional help text"
				label={
					<>
						Dropdown example <span className="regular">(optional)</span>
					</>
				}
			>
				<Dropdown
					{...args}
					error={error}
					size={size}
					className={css({ maxWidth: '400px' })}
					id="epo-dropdown-97586"
					value={value}
					onChange={params => setValue(params.value)}
					options={options}
					itemAfter={
						<div className={css({ textAlign: 'center' })}>
							<Link href="#">See all results</Link>
						</div>
					}
					startOpen
				></Dropdown>
			</FormControl>
		</div>
	);
};
