import React, { useState, useEffect } from 'react';
import { Input as InputBW } from 'baseui/input';
import { ThemeProvider } from 'baseui';
import {
	inputBaseStyle,
	inputBackStyle,
	inputSizes,
	inputStyle,
	RootFocusStyles,
	RootErrorStyles,
	RootPositiveStyles,
	ForceRemoveBorders,
	IconsInputStyles,
	RemovePaddings, 
	RootReadonlyStyles, RootDisabledStyles
} from './styles';
import { Theme } from '../../themes/epo/index';
import { Icon } from '../icon';
import { withPermissionsProps } from '../../hoc/withPermissions';
import { IDummyProps, IOpenInterface } from './types';

type EpoType = IDummyProps & withPermissionsProps;

export const View = (props: IOpenInterface) => {
	// TODO: strange error on using EpoType
	const { label, caption, onChange, onBlur, ...rest } = props;
	const [error, setError] = useState(false);
	const [myDirty, setDirty] = useState(false);
	const [myBlur, setBlurred] = useState(false);
	const [value, setValue] = React.useState(props.value);

	useEffect(() => {
		if (rest.pattern) {
			const isValid = rest.pattern.test(value);
			setError(isValid);
		}
		setError((myDirty && rest.required && value === '') || props.error);
	}, [props.error, myDirty, rest.pattern, rest.required, value]);

	const onChangeHandler = (event: React.FormEvent<HTMLInputElement>) => {
		setDirty(true);
		if (onChange) onChange(event);
	};

	const onBlurHandler = (event: React.FormEvent<HTMLInputElement>) => {
		setBlurred(true);
		if (onBlur) onBlur(event);
	};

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

	return (
		<ThemeProvider theme={Theme}>
				<InputBW
					{...props}
					onChange={onChangeHandler}
					onBlur={onBlurHandler}
					error={error || props.error}
					overrides={{
						Root: {
							style: ({ $isFocused, $error, $positive }) => {
								const focusCtrl = $isFocused ? RootFocusStyles : {};
								const errorCtrl = $error || error ? RootErrorStyles : {};
								const positiveCtrl = $positive ? RootPositiveStyles : {};
								const readonlyCtrl = props.readonly ? RootReadonlyStyles : {};
								const disabledCtrl = props.disabled ? RootDisabledStyles : {};
								return {
									...inputBaseStyle(props, $isFocused),
									...errorCtrl,
									...positiveCtrl,
									...focusCtrl,
									...readonlyCtrl,
									...disabledCtrl
								};
							},
							props: {
								...{ key: props.key, className: props.spacing },
							},
						},
						InputContainer: {
							style: {
								...inputBackStyle,
								...RemovePaddings,
								...ForceRemoveBorders,
							},
						},
						Input: {
							style: () => {
								return {
									...inputBackStyle,
									...inputStyle,
									...inputSizes(props),
									...ForceRemoveBorders,
								};
							},
							props: {
								...dataProps,
								...dataAria,
								...{ 
									name: props.name, id: props.id, readonly: props.readonly ? "readonly" : false, tabindex: props.tabindex || 0 },
							},
						},
						ClearIcon: {
							style: () => {
								return {
									position: 'relative',
									zIndex: 2,
									paddingRight: '18px' // Trick to hide the original icon
								}
							}							
						}, 
						ClearIconContainer: {
							style: () => {
								return {
									paddingRight: props.iconAfter ? '0' : '12px', // Trick to hide the original icon
									':before': {
										content: "'close' !important",
										fontFamily: 'Material Icons',
										display: 'block',
										position: 'absolute',
										zIndex: 1,
										color: '#5E7C8F',
										fontSize: '18px',
									}
								}
							}
						},
						EndEnhancer: {
							style: {
								...inputBackStyle,
								...IconsInputStyles,
							},
						},
						StartEnhancer: {
							style: {
								...inputBackStyle,
								...IconsInputStyles,
							},
						},
					}}
					placeholder={props.placeholder}
					endEnhancer={props.iconAfter && <Icon icon={props.iconAfter} color="#5E7C8F" />}
					startEnhancer={props.iconBefore && <Icon icon={props.iconBefore} color="#5E7C8F" />}
				/>
		</ThemeProvider>
	);
};
