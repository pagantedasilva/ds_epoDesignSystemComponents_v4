import { useStyletron } from 'baseui';
import React from 'react';
import { styled } from '../../Themes';
import { Icon, MIcon } from '../Icon';
import { TYPE } from './types';

export const CheckboxOn = styled('span', ({ ishighlighted, $theme }: any) => {
	return {
		display: 'flex',
		height: '1.8rem',
		width: '1.8rem',
		borderRadius: 'var(--epods--border-radius)',
		backgroundColor: ishighlighted ? 'var(--epods--color-bluegrey-100)' : 'var(--epods--color-primary)',
		marginRight: '0.8rem',
		paddingLeft: '0rem',
	};
});

export const CheckboxOff = styled('span', ({ ishighlighted, $theme }: any) => {
	return {
		display: 'flex',
		height: '1.8rem',
		width: '1.8rem',
		borderRadius: 'var(--epods--border-radius)',
		backgroundColor: ishighlighted ? 'var(--epods--color-bluegrey-100)' : 'var(--epods--color-bluegrey-200)',
		marginRight: '0.8rem',
		paddingLeft: '0rem',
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
					<CheckboxOff ishighlighted={option?.isHighlighted ? 'true' : undefined}>
						<MIcon icon="check" color="transparent" size="1.8rem" />
					</CheckboxOff>
				),
				selected: (
					<CheckboxOn ishighlighted={option?.isHighlighted ? 'true' : undefined}>
						<MIcon icon="check" color="var(--epods--color-text-primary-contrast)" size="1.8rem" />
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
