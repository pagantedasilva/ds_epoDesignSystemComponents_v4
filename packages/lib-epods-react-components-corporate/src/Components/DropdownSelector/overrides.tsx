import { MIcon } from '@epo/epods-react-components-neutral/src/Components/Icon';
import React from 'react';
import {
	containerStyles,
	dropdownContainerStyles,
	dropdownListItemStyles,
	popoverBodyStyles,
	popoverInnerStyles,
	rootStyles,
	selectedContainerStyles,
	selectedTextStyles,
} from './styles';

export const overrides = {
	Root: {
		style: {
			...rootStyles,
		},
	},
	ControlContainer: {
		style: {
			...containerStyles,
		},
	},
	SingleValue: {
		style: {
			...selectedTextStyles,
		},
	},
	ValueContainer: {
		style: {
			...selectedContainerStyles,
		},
	},
	IconsContainer: {
		style: {
			paddingRight: '8px',
		},
	},
	SelectArrow: {
		component: () => <MIcon icon="keyboard_arrow_down" size="24px" />,
	},
	Popover: {
		props: {
			overrides: {
				Body: {
					style: {
						...popoverBodyStyles,
					},
				},
				Inner: {
					style: {
						...popoverInnerStyles,
					},
				},
			},
		},
	},
	Dropdown: {
		style: { ...dropdownContainerStyles },
	},
	DropdownListItem: {
		style: { ...dropdownListItemStyles },
	},
};
