import React, { useEffect } from 'react';
import { Select } from 'baseui/select';
import { ThemeProvider } from 'baseui';
import { LocaleProvider } from 'baseui';

import { IDummyProps, IOpenInterface } from './types';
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
	dropdownInputBadge,
} from './styles';
import { Icon } from '../icon';
import { localeDropdown } from './i18n';
import { tagOverrideDropdown, multiSumaryDropdown } from './overrides';

const View = (props: IDummyProps & IOpenInterface) => {
	const { error, backspaceRemoves = false, icon = 'search', iconButton, labelKey = 'label', valueKey = 'id' } = props;
	const [value, setValue] = React.useState(props.value);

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

	useEffect(() => {
		setValue(props.value);
	}, [props.value]);

	const dataProps: IOpenInterface = { ...props };
	const dataAria: IOpenInterface = { ...props };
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

	const onChangeHandler = (e: any) => {
		console.log(e);
		setValue(e.value);
		props.onChange && props.onChange(e);
	};

	return (
		<ThemeProvider theme={Theme}>
			<LocaleProvider locale={localeDropdown(props)}>
				<div style={{ display: 'flex' }} className={props.spacing}>
					<Select
						{...props}
						error={error}
						onBlurResetsInput={false}
						backspaceRemoves={backspaceRemoves}
						getOptionLabel={(props.itemBefore || props.itemAfter) && getLabel}
						//getValueLabel={(props.itemBefore || props.itemAfter) && getLabel}
						labelKey={labelKey}
						valueKey={valueKey}
						onChange={(e: any) => onChangeHandler(e)}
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
										...dropdownInputBadge(props),
										...{ alignContent: 'center', position: 'relative' },
										cursor: props.multi && props.searchable ? 'pointer' : undefined,
									};
								},
							},
							SelectArrow: {
								component: () => (
									<span style={{ display: 'block', height: '20px' }}>
										<Icon icon="keyboard_arrow_down" color="#5E7C8F" size="22px" />
									</span>
								), // new variable color for the new definition
							},
							Root: {
								style: () => {
									return {
										...{ display: 'inline-block' },
										...dropdownSpacingStyle(props),
										...dropdownFontStyles(props),
									};
								},
								props: {
									id: props.id,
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
												props.clearable && value && value?.length > 0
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
							/* ClearIcon: {
								style: () => {
									return {};
								},
								component: () => <Icon icon="close" />
							}, */
							/* IconsContainer: {
								style: () => {
									return {};
								},
							}, */
							Input: {
								style: () => {
									return {
										...dropdownFontStyles(props),
									};
								},
								props: {
									...dataProps,
									...dataAria,
									name: props.name,
									readonly: props.multi && props.searchable ? true : undefined,
									tabindex: props.tabindex || 0,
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
												tabindex: props.tabindex || 0,
										  },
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
