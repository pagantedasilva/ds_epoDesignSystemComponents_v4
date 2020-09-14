import React from 'react';
import { Icon } from 'components/icon';
import { TYPE } from 'components/dropdown/types';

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
				<span style={{ paddingRight: '8px', display: 'flex' }}>
					<Icon icon="check" color="transparent" />
				</span>
			),
			selected: (
				<span style={{ paddingRight: '8px', display: 'flex' }}>
					<Icon icon="check" color="var(--epods--color-primary)" />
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
