import React, { useState, useEffect } from 'react';
import { Input as InputBW } from 'baseui/input';
import { ThemeProvider } from 'baseui';
import {
 InputEpoCustoms, InputBaseFontStyle, InputDisabledInputStyles
} from './styles';
import { Theme } from '../themes/epo/index';
import { Icon } from '../Icon';
import { withPermissionsProps } from '../hoc/withPermissions';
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
							style: ({ $theme, $isFocused, $error, $positive }) => {
								return {
									...InputBaseFontStyle($theme),
									...InputEpoCustoms($theme, $isFocused, $error, $positive, props)
								};
							},
							props: {
								...{ key: props.key, className: props.spacing },
							},
						},
						InputContainer: {
							style: ({$theme}) => {
								return {
									...InputBaseFontStyle($theme),
								}
							},
						},
						Input: {
							style: ({$theme, $disabled}) => {
								return {
									...InputDisabledInputStyles($theme, ($disabled || props.disabled)),
									/* ...inputBackStyle,
									...inputStyle,
									...inputSizes(props),
									...ForceRemoveBorders, */
								};
							},
							props: {
								...dataProps,
								...dataAria,
								...{ name: props.name, id: props.id, tabIndex: props.tabIndex || 0 },
							},
						},
						EndEnhancer: {
							style: {
								/* ...inputBackStyle,
								...IconsInputStyles, */
							},
						},
						StartEnhancer: {
							style: {
								/* ...inputBackStyle,
								...IconsInputStyles, */
							},
						},
					}}
					placeholder={props.placeholder}
					endEnhancer={props.iconAfter && <Icon icon={props.iconAfter} />}
					startEnhancer={props.iconBefore && <Icon icon={props.iconBefore} />}
				/>
		</ThemeProvider>
	);
};
