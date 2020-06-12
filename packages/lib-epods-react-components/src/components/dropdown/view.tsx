import React, { useState } from 'react';
import { Select } from 'baseui/select';
import { ThemeProvider } from 'baseui';

import { IDummyProps, ISmartState } from './types';
import { Theme } from '../../themes/epo/index';
import { Button } from 'components/button';
import {
	dropdownStatusStyle,
	dropdownFontStyles,
	dropdownSpacingStyle,
	dropdownSizeStyles,
	dropdownPaddingStyles,
} from './styles';
import { Icon } from '../icon';

const View = (props: IDummyProps) => {
	const { error, backspaceRemoves = false } = props;

	return (
		<ThemeProvider theme={Theme}>
			<div style={{ display: 'flex' }}>
				<Select
					{...props}
					error={error}
					onBlurResetsInput={false}
					creatable={true}
					backspaceRemoves={backspaceRemoves}
					overrides={{
						ControlContainer: {
							style: ({ $isFocused, $error, $positive }) => {
								return {
									...dropdownStatusStyle($error || error, $positive, $isFocused),
									...dropdownSizeStyles(props),
								};
							},
						},
						SearchIcon: {
							component: ({}) => <Icon icon="search" for="buttonBefore" />,
							/* style: () => {
								return { transform: 'scale(1.5)', height: 'auto' };
							}, */
						},
						SearchIconContainer: {
							/* style: () => {
								return {
									backgroundColor: 'transparent !important;',
								};
							}, */
						},
						Placeholder: {
							style: () => {
								return {
									...dropdownFontStyles(props),
								};
							},
						},
						ValueContainer: {
							style: () => {
								return {
									...dropdownFontStyles(props),
									...dropdownPaddingStyles(props),
								};
							},
						},
						SelectArrow: {
							component: ({}) => <Icon icon="keyboard_arrow_down" for="tag" />,
						},
						Root: {
							style: () => {
								return {
									...{ display: 'inline-block', minWidth: '250px' },
									...dropdownSpacingStyle(props),
									...dropdownFontStyles(props),
								};
							},
						},
						StatefulMenu: {
							style: () => {
								return {};
							},
						},
						OptionContent: {
							style: ({ $selected }) => {
								return {
									color: $selected ? 'var(--epods--color-primary)' : 'inherit',
								};
							},
						},
						DropdownListItem: {
							style: () => {
								return {
									...dropdownFontStyles(props),
									':hover': {
										backgroundColor: 'var(--epods--color-signal-info-background)',
									},
								};
							},
						},
						DropdownOption: {
							style: () => {
								return {};
							},
						},
						Dropdown: {
							style: () => {
								return {
									':focus': {
										outline: '0',
									},
								};
							},
						},
						DropdownContainer: {
							style: () => {
								return {};
							},
						},
						Popover: {
							style: () => {
								return {};
							},
						},
						LoadingIndicator: {
							style: () => {
								return {};
							},
						},
						ClearIcon: {
							//component: ({}) => <Icon icon="close" for="tag" />,
							style: () => {
								return {};
							},
						},
						IconsContainer: {
							style: () => {
								return {};
							},
						},
						Input: {
							style: () => {
								return {
									...dropdownFontStyles(props),
								};
							},
						},
						InputContainer: {
							style: () => {
								return {};
							},
						},
						MultiValue: {
							style: () => {
								return {
									...{ height: 'auto' },
									...dropdownFontStyles(props),
								};
							},
						},
						SingleValue: {
							style: () => {
								return {
									...{ height: 'auto' },
									...dropdownFontStyles(props),
								};
							},
						},
					}}
				/>
			</div>
		</ThemeProvider>
	);
};

export default View;
