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
		borderColor: 'var(--epods--color-bluegrey-500)',
		borderWidth: '0.1rem',
		borderStyle: 'solid',
		boxShadow: 'none',
		borderRadius: 'var(--epods--border-radius)',
		backgroundColor: ishighlighted ? 'var(--epods--color-bg-primary-hover)' : 'var(--epods--color-bg-primary)',
		marginRight: '0.8rem',
		paddingLeft: '0rem',
	};
});

export const CheckboxOff = styled('span', ({ ishighlighted, $theme }: any) => {
	return {
		display: 'flex',
		height: '1.8rem',
		width: '1.8rem',
		borderColor: 'var(--epods--color-bluegrey-500)',
		borderWidth: '0.1rem',
		borderStyle: 'solid',
		boxShadow: 'white 0px 0px 0px 2px inset',
		borderRadius: 'var(--epods--border-radius)',
		backgroundColor: ishighlighted ? 'var(--epods--input-boxes-bg-hover)' : 'var(--epods--input-boxes-bg)',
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
						<MIcon icon="check" color="transparent" size="1.6rem" />
					</CheckboxOff>
				),
				selected: (
					<CheckboxOn ishighlighted={option?.isHighlighted ? 'true' : undefined}>
						<MIcon icon="check" color="var(--epods--color-text-inverted)" size="1.6rem" />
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
