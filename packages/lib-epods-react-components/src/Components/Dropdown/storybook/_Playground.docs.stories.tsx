import React, { useState } from 'react';
import { Dropdown, DropdownProps } from '..';
import { useStyletron } from '../../../Themes';
import { FormControl } from '../../Form-control';
import { Link } from '../../Link';
import { Value } from '../types';

import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { examplesJson, infoDescription } from './config/DocsConfig';
import { argTypes } from './config/argTypes';
import { MIcon } from '../../Icon';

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
	let options = [
		{ label: 'AntiqueWhite', id: '#FAEBD7' },
		{ label: 'Aqua', id: '#00FFFF' },
		{ label: 'Aquamarine', id: '#7FFFD4' },
		{ label: 'Azure', id: '#F0FFFF' },
		{ label: 'Beige', id: '#F5F5DC' },
	];
	const beforeOptions = {
		default: () => (
			<span style={{ paddingRight: '8px' }}>
				<MIcon icon="check" color="transparent" />
			</span>
		),
		selected: () => (
			<span style={{ paddingRight: '8px' }}>
				{/* <MIcon icon="check" color="var(--epods--color-primary)" /> */}
				<MIcon icon="check" color="var(--epods--color-text-primary-action)" />
			</span>
		),
	};
	return (
		<div
			className="p-xs my-0"
			style={{
				width: '400px',
				height: '300px',
			}}
		>
			<Dropdown
				data-testid="epo-dropdown"
				id="epo-dropdown-97586"
				value={[{ label: 'Azure', id: '#F0FFFF' }]}
				searchable={false}
				clearable={false}
				itemBefore={beforeOptions}
				onChange={() => null}
				options={options}
			/>
		</div>
	);
};
