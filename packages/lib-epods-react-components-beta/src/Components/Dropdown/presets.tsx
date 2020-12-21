import React from 'react';
import { Icon } from '../Icon';
import { TYPE } from './types';

export const presets = {
	select: {
		searchable: false,
		clearable: false,
	},

	combo: {
		searchable: true,
		backspaceRemoves: true,
		clearable: true,
		creatable: false,
		closeOnSelect: true,
		deleteRemoves: true,
		escapeClearsValue: true,
		openOnClick: true,
	},

	'multi-tags': {
		searchable: false,
		clearable: false,
		multi: true,
		filterOutSelected: true,
		closeOnSelect: true,
	},

	multi: {
		escapeClearsValue: true,
		openOnClick: true,
		creatable: false,
		backspaceRemoves: true,
		deleteRemoves: true,
		searchable: true,
		clearable: false,
		multi: true,
		filterOutSelected: false,
		closeOnSelect: false,
		placeholder: '',
		itemBefore: {
			default: (
				<span
					style={{
						display: 'flex',
						height: '18px',
						width: '18px',
						borderRadius: '4px',
						backgroundColor: 'var(--epods--color-grey-300)',
						marginRight: '8px',
						paddingLeft: '0px',
					}}
				>
					<Icon icon="check" color="transparent" size="18px" for="clean" />
				</span>
			),
			selected: (
				<span
					style={{
						display: 'flex',
						height: '18px',
						width: '18px',
						borderRadius: '4px',
						backgroundColor: 'var(--epods--color-primary)',
						marginRight: '8px',
						paddingLeft: '0px',
					}}
				>
					<Icon icon="check" color="var(--epods--color-white)" size="18px" for="clean" />
				</span>
			),
		},
	},

	creatable: {
		type: TYPE.search,
		clearable: true,
		creatable: true,
	},
};
