import React, { useEffect, useState } from 'react';
import { Select } from 'baseui/select';
import { ThemeProvider, useStyletron } from 'baseui';
import { LocaleProvider } from 'baseui';

import { IDummyProps } from './types';
import { Theme } from '../../Themes/index';
import {
	dropdownStatusStyle,
	dropdownFontStyles,
	dropdownSpacingStyle,
	dropdownSizeStyles,
	dropdownPaddingStyles,
	dossierInputSearchIconContainerStyles,
	dropdownPaddingComboStyles,
	dropdownInputBadge,
	dropdownOptionStyle,
} from './styles';
import { Icon } from '../Icon';
import { localeDropdown } from './i18n';
import { tagOverrideDropdown, multiSumaryDropdown } from './overrides';
import { StyleObject } from 'styletron-react';
import { presets } from './presets';

export const View = (props: IDummyProps ) => {
	const { error, backspaceRemoves = false, icon = 'search', iconButton, labelKey = 'label', valueKey = 'id', positive = false } = props;
	const [css, theme] = useStyletron();

	const elementBefore = (props: any, option: any, item: any) => {
		if (props.itemBefore && props.itemBefore !== true)  {
			if (props.preset == "multi") {
				return item == "selected" 
				 ? presets(css, option).multi.itemBefore.selected
				 : presets(css, option).multi.itemBefore.default
			}
			return item == "selected" 
				? props.itemBefore.selected
				: props.itemBefore.default
		}
	}

	const getLabel = ({ option }: any) => {
		const itemBefore = (props.value && props.value.find((element: any) => element.id == option.id))
		? <span>{elementBefore(props, option, "selected")}</span>
		: <span>{elementBefore(props, option, "default")}</span>
		
		return (
			<React.Fragment>
				<div style={{ display: 'flex', alignItems: 'center' }}>
					{itemBefore}
					<span>{option.before}</span>
					<span style={{ flex: '1 1 auto' }}>{option.label}</span>
					<span>{option.after}</span>
				</div>
			</React.Fragment>
		);
	};

	const dataProps: any = { ...props };
	const dataAria: any = { ...props };
	Object.keys(dataProps).map(function(key, _index) {
		if (!key.startsWith('data-')) {
			delete dataProps[key];
		}
	});
	Object.keys(dataAria).map(function(key, _index) {
		if (!key.startsWith('aria-')) {
			delete dataAria[key];
		}
	});

	return (
			<LocaleProvider locale={localeDropdown(props)}>
				<div style={{ display: 'flex' }} className={props.spacing}>
					<Select
						{...props}
						error={error}
						onBlurResetsInput={false}
						backspaceRemoves={backspaceRemoves}
						getOptionLabel={(props.itemBefore || props.itemAfter) && getLabel}
						labelKey={labelKey}
						valueKey={valueKey}
						overrides={{
							ControlContainer: {
								style: ({ $isFocused, $error, $multi, $theme, $disabled, }) => {
									return {
										...dropdownStatusStyle($error, positive, $isFocused, $disabled,),
										...dropdownSizeStyles($multi, $theme),
										margin: '0px',
									};
								},
								props: {
									'data-epo': 'epo-dropdown',
								},
							},
							SearchIcon: {
								component: () => (
									<Icon
										icon={iconButton || icon}
										for="buttonBefore"
										color={iconButton ? 'var(--epods--color-white)' : 'var(--epods--color-black)'}
									/>
								),
							},
							SearchIconContainer: {
								style: () => {
									return iconButton ? { ...dossierInputSearchIconContainerStyles() } : {};
								},
							},
							Placeholder: {
								style: ({ $theme }) => {
									return {
										...dropdownFontStyles($theme),
										position: props.multi ? 'unset' : 'absolute',

									};
								},
							},
							ValueContainer: {
								style: ({ $theme, $multi }) => {
									return {
										...dropdownFontStyles($theme),
										...dropdownPaddingStyles($theme, props, $multi),
										...dropdownPaddingComboStyles($theme, props),
										...dropdownInputBadge(props),
										...{ alignContent: 'center', position: 'relative' },
										cursor: props.multi && props.searchable ? 'pointer' : undefined,
									} as StyleObject;
								},
							},
							SelectArrow: {
								component: () => (
									<span style={{ display: 'block', height: '20px' }}>
										<Icon icon="keyboard_arrow_down" color="#404955" size="22px" />
									</span>
								),
							},
							Root: {
								style: ({ $theme }) => {
									return {
										...{ display: 'inline-block' },
										...dropdownSpacingStyle(),
										...dropdownFontStyles($theme),
									};
								},
							},
							OptionContent: {
								style: ({ $selected, $isHighlighted, $theme }) => {
									return {
										...dropdownOptionStyle($theme, $selected, $isHighlighted, props),
										fontWeight: 'normal',
										fontFamily: 'var(--epods--font-secondary)',
										fontSize: $theme.dropdown.dropdownTextSize,
										lineHeight: $theme.dropdown.dropdownTextHeight,
										marginTop: '0px',
										marginBottom: '4px',
										marginRight: '4px',
										marginLeft: '4px',
										':hover': {
											backgroundColor: $selected
												? props.multi
													? 'var(--epods--color-white)'
													: 'var(--epods--color-blue-50)'
												: 'var(--epods--color-white)',
										},
									};
								},
							},
							DropdownListItem: {
								style: () => {
									return {
										paddingTop: '0px',
										paddingBottom: '0px',
										paddingRight: '0px',
										paddingLeft: '0px',
									};
								},
							},
							Dropdown: {
								style: () => {
									return {
										boxShadow: 'none',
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
								props: {
									'data-epo': 'epo-dropdown',
								},
							},
							ClearIcon: {
								style: () => {
									return {
										position: 'relative',
										zIndex: 2,
										paddingRight: '18px', // Trick to hide the original icon
									};
								},
								props: {
									tabIndex: 0,
								},
							},
							IconsContainer: {
								style: () => {
									return {
										':before': {
											content:
												props.clearable && props.value && props.value?.length > 0
													? "'close' !important"
													: '',
											fontFamily: 'Material Icons',
											display: 'block',
											position: 'absolute',
											zIndex: 1,
											color: '#5E7C8F',
											fontSize: '18px',
										},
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
										Body: {
											style: () => {
												return {
													zIndex: 99,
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
							Input: {
								style: ({ $theme }) => {
									let hideInput = {};
									if (props.preset == "multi") {
										hideInput = {
											height: '0px',
											width: '0px',
											position: 'absolute'
										}
									}
									return {
										...dropdownFontStyles($theme),
										...hideInput
									};
								},
								props: {
									...dataProps,
									...dataAria,
									name: props.name,
									readonly: props.multi && props.searchable ? true : undefined,
									tabIndex: props.tabIndex || 0,
								},
							},
							InputContainer: {
								...multiSumaryDropdown(props),
								style: () => {
									return {};
								},
								...{
									props: props.searchable
										? {}
										: {
												...dataProps,
												...dataAria,
												name: props.name,
												// TODO check :: readonly: props.multi && props.searchable ? true : undefined,
												tabIndex: props.tabIndex || 0,
										  },
								},
							},
							SingleValue: {
								style: ({ $theme }) => {
									return {
										...{ height: 'auto' },
										...dropdownFontStyles($theme),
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
	);
};
