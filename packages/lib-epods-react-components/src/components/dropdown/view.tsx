import React from 'react';
import { Select } from 'baseui/select';
import { ThemeProvider } from 'baseui';
import { LocaleProvider } from 'baseui';

import { IDummyProps } from './types';
import { Theme } from '../../themes/epo/index';
import {
	dropdownStatusStyle,
	dropdownFontStyles,
	dropdownSpacingStyle,
	dropdownSizeStyles,
	dropdownPaddingStyles,
	dossierInputSearchIconContainerStyles,
	dropdownPaddingComboStyles,
	dossierInputDropdownListItemStyles,
} from './styles';
import { Icon } from '../icon';
import { localeDropdown } from './i18n';
import { tagOverrideDropdown, multiSumaryDropdown } from './overrides';

const View = (props: IDummyProps) => {
	const { error, backspaceRemoves = false, icon = 'search', iconButton } = props;

	const getLabel = ({ option }: any) => {
		if (props.value && props.value.find((element: any) => element.id == option.id)) {
			return (
				<React.Fragment>
					<div style={{ display: 'flex', alignItems: 'center' }}>
						<span>{props.itemBefore && props.itemBefore !== true && props.itemBefore.selected}</span>
						<span>{option.before}</span>
						<span style={{ flex: '1 1 auto' }}>{option.label}</span>
						<span>{option.after}</span>
					</div>
				</React.Fragment>
			);
		} else {
			return (
				<React.Fragment>
					<div style={{ display: 'flex', alignItems: 'center' }}>
						<span>{props.itemBefore && props.itemBefore !== true && props.itemBefore.default}</span>
						<span>{option.before}</span>
						<span style={{ flex: '1 1 auto' }}>{option.label}</span>
						<span>{option.after}</span>
					</div>
				</React.Fragment>
			);
		}
	};

	return (
		<ThemeProvider theme={Theme}>
			<LocaleProvider locale={localeDropdown(props)}>
				<div style={{ display: 'flex' }}>
					<Select
						{...props}
						error={error}
						onBlurResetsInput={false}
						backspaceRemoves={backspaceRemoves}
						getOptionLabel={(props.itemBefore || props.itemAfter) && getLabel}
						//getValueLabel={(props.itemBefore || props.itemAfter) && getLabel}
						overrides={{
							ControlContainer: {
								style: ({ $isFocused, $error, $positive, $multi }) => {
									return {
										...dropdownStatusStyle($error || error, $positive, $isFocused),
										...dropdownSizeStyles(props, $multi),
									};
								},
							},
							SearchIcon: {
								component: () => (
									<Icon
										icon={iconButton || icon}
										for="buttonBefore"
										color={iconButton ? 'white' : 'black'}
									/>
								),
							},
							SearchIconContainer: {
								style: () => {
									return iconButton ? { ...dossierInputSearchIconContainerStyles() } : {};
								},
							},
							Placeholder: {
								style: () => {
									return {
										...dropdownFontStyles(props),
										position: 'absolute',
									};
								},
							},
							ValueContainer: {
								style: ({ $multi }) => {
									return {
										...dropdownFontStyles(props),
										...dropdownPaddingStyles(props, $multi),
										...dropdownPaddingComboStyles(props),
										...{ alignContent: 'center', position: 'relative' },
									};
								},
							},
							SelectArrow: {
								component: () => <Icon icon="keyboard_arrow_down" for="tag" />,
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
							OptionContent: {
								style: ({ $selected }) => {
									return {
										color: $selected ? 'var(--epods--color-primary)' : 'inherit',
									};
								},
							},
							DropdownListItem: {
								style: ({ $isHighlighted }) => {
									return {
										...dropdownFontStyles(props),
										...dossierInputDropdownListItemStyles($isHighlighted),
										':hover': {
											backgroundColor: 'var(--epods--color-signal-info-background)',
										},
									};
								},
							},
							DropdownOption: {
								style: () => {
									return {
										boxShadow: 'none',
									};
								},
							},
							Dropdown: {
								style: () => {
									return {
										boxShadow: 'none',
										// 'rgba(63, 63, 68, 0.15) 0px 1px 3px 0px, rgba(63, 63, 68, 0.05) 0px 0px 0px 0px',
										':focus': {
											outline: '0',
										},
									};
								},
							},
							DropdownContainer: {
								style: () => {
									return {
										boxShadow: 'none',
									};
								},
							},
							Popover: {
								style: () => {
									return {
										// border: '2px dashed red',
									};
								},
								props: {
									overrides: {
										Root: {
											style: () => {
												return {
													// border: '2px dotted blue',
												};
											},
										},
									},
								},
							},
							LoadingIndicator: {
								style: () => {
									return {};
								},
							},
							ClearIcon: {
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
								...multiSumaryDropdown(props),
							},
							SingleValue: {
								style: () => {
									return {
										...{ height: 'auto' },
										...dropdownFontStyles(props),
									};
								},
							},
							MultiValue: {
								...tagOverrideDropdown(props),
							},
						}}
					/>
				</div>
			</LocaleProvider>
		</ThemeProvider>
	);
};

export default View;
