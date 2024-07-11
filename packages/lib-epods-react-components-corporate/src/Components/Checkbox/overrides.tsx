import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import { CheckboxOverrides } from 'baseui/checkbox';
import React from 'react';
import { CheckboxProps } from './types';

export const checkboxOverrides = (props: CheckboxProps): CheckboxOverrides => ({
	Checkmark: {
		style: ({ $isError }) => ({
			margin: 0,
			padding: 0,
			borderWidth: 0,
			boxShadow: '0',
			...($isError && {
				borderWidth: '2px',
			}),
			alignSelf: 'center',
		}),
	},
	Label: {
		style: ({}) => ({
			display: 'flex',
			flexDirection: 'row',
		}),
	},
});
