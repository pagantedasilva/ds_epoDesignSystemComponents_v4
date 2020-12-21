import React, { useState, useEffect } from 'react';
import { Input } from 'baseui/input';
import { BaseProvider } from 'baseui';
import {
	InputEpoCustoms,
	InputBaseFontStyle,
	InputBaseStyle,
	IconBeforeInputStyles,
	InputDisabledStyle,
	ForceRemoveBorders,
	IconAfterInputStyles,
	InputSpacing,
	InputColorStyle,
} from './styles';
import { Theme } from '../../Themes/epo/index';
import { Icon } from '../Icon';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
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
		<BaseProvider theme={Theme}>
			<div style={{ display: 'flex' }}>
				<Input
					{...props}
					onChange={onChangeHandler}
					onBlur={onBlurHandler}
					error={error || props.error}
					overrides={{
						Root: {
							style: ({ $theme, $isFocused, $error, $positive }) => {
								return {
									...InputBaseFontStyle($theme),
									...InputBaseStyle($theme, props, $isFocused),
									...InputEpoCustoms($theme, $isFocused, $error, $positive, props),
								};
							},
							props: {
								...{
									className: props.className || props.spacing,
									'data-epo': 'epo-input',
									key: props.key,
									ref: props.ref,
									id: props.id,
								},
							},
						},
						InputContainer: {
							style: ({ $theme }) => {
								return {
									...ForceRemoveBorders,
									backgroundColor: 'transparent',
								};
							},
						},
						Input: {
							style: ({ $theme }) => {
								return {
									...InputBaseFontStyle($theme),
									...InputSpacing($theme, props),
									...InputDisabledStyle($theme, props),
									...InputColorStyle($theme, props),
									backgroundColor: 'transparent',
								};
							},
							props: {
								...dataProps,
								...dataAria,
								tabIndex: props.tabIndex || 0,
								name: props.name,
								readonly: props.readonly ? 'readonly' : false,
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
									},
								};
							},
						},
						EndEnhancer: {
							style: ({ $theme }) => {
								return {
									//...inputBackStyle,
									...IconAfterInputStyles($theme),
									backgroundColor: 'transparent',
								};
							},
						},
						StartEnhancer: {
							style: ({ $theme }) => {
								return {
									//...inputBackStyle,
									...IconBeforeInputStyles($theme),
									backgroundColor: 'transparent',
								};
							},
						},
					}}
					placeholder={props.placeholder}
					endEnhancer={
						props.iconAfter && (
							<Icon
								icon={props.iconAfter}
								for="clean"
								color={props.disabled ? 'var(--epods--color-grey-500)' : ''}
							/>
						)
					}
					startEnhancer={
						props.iconBefore && (
							<Icon
								icon={props.iconBefore}
								for="clean"
								color={props.disabled ? 'var(--epods--color-grey-500)' : ''}
							/>
						)
					}
				/>
			</div>
		</BaseProvider>
	);
};
