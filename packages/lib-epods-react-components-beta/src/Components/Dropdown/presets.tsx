import { useStyletron } from 'baseui';
import React from 'react';
import { styled } from '../../Themes';
import { Icon, MIcon } from '../Icon';
import { TYPE } from './types';

export const CheckboxOn = styled('span', ({ isHighlighted, $theme }: any) => {
	return {
		display: 'flex',
		height: '18px',
		width: '18px',
		borderRadius: '4px',
		backgroundColor: isHighlighted ? 'var(--epods--color-bluegrey-100)' : 'var(--epods--color-primary)',
		marginRight: '8px',
		paddingLeft: '0px',
	};
});

export const CheckboxOff = styled('span', ({ isHighlighted, $theme }: any) => {
	return {
		display: 'flex',
		height: '18px',
		width: '18px',
		borderRadius: '4px',
		backgroundColor: isHighlighted ? 'var(--epods--color-bluegrey-100)' : 'var(--epods--color-bluegrey-200)',
		marginRight: '8px',
		paddingLeft: '0px',
	};
});

export const presets = (option: any) => {
	return {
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
			textMultiSummary: <span>Item selected</span>,
			placeholder: 'Select...',
			badge: true,
			itemBefore: {
				default: (
					<CheckboxOff isHighlighted={option?.isHighlighted}>
						<MIcon icon="check" color="transparent" size="18px" />
					</CheckboxOff>
				),
				selected: (
					<CheckboxOn isHighlighted={option?.isHighlighted}>
						<MIcon icon="check" color="var(--epods--color-white)" size="18px" />
					</CheckboxOn>
				),
			},
		},

		creatable: {
			type: TYPE.search,
			clearable: true,
			creatable: true,
		},
	};
};
