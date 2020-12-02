/* eslint-disable @typescript-eslint/no-use-before-define */
import React, { useState, useEffect } from 'react';
import { ISmartProps, ISmartState, IOpenInterface } from './types';
import View from './view';
import { FirstArgument } from '../utils/types/Misc';
import { withPermissions } from '../hoc';
import { presets } from './presets';

export const EpoDropdown = (props: ISmartProps & IOpenInterface) => {
	const { onChange, onInputChange, onBlur, onFocus, ...rest } = props;

	const [value, setValue] = useState<ISmartState['value']>(props.value);
	const [isBlurred, setBlurred] = useState<ISmartState['isBlurred']>(false);
	const [isFocused, setFocused] = useState<ISmartState['isBlurred']>(false);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [isDirty, setDirty] = useState<ISmartState['isDirty']>(false);
	const [searchText, setSearchText] = useState<ISmartState['searchText']>('');
	const [isValidFormat, setIsValidFormat] = useState<ISmartState['isValidFormat']>(false);
	const [options, setOptions] = useState<ISmartProps['options']>([]);

	useEffect(() => {
		setOptions(props.options);
	}, []);

	useEffect(() => {
		let isValid = true;
		if (isBlurred) {
			if (props.required) {
				if (value?.length == 0) {
					isValid = false;
				}
			}
		}
		setIsValidFormat(isValid);
	}, [value, searchText, isBlurred, props.required]);

	useEffect(() => {
		setValue(props.value);
	}, [props.value]);

	const onChangeHandler: ISmartProps['onChange'] = (params: FirstArgument<ISmartProps['onChange']>) => {
		const text = params.value && params.value.length ? params.value[0].label : '';
		const isValid = isFormatValid(text as any);
		setValue([...params.value]);
		setSearchText(text as any);
		setDirty(true);

		props.preset == 'creatable'; // TODO: add this in a new property && inputHandlerCreatablePreset(params.value);

		if (isValid && onChange) onChange(params);
	};

	const onInputChangeHandler: ISmartProps['onInputChange'] = (event: React.FormEvent<HTMLInputElement>) => {
		const text = event.currentTarget.value;
		setSearchText(text);
		if (onInputChange) onInputChange(event);
	};

	const onBlurHandler: ISmartProps['onBlur'] = (event: FirstArgument<HTMLInputElement | ISmartProps['onBlur']>) => {
		setBlurred(true);
		setFocused(false);
		if (onBlur) onBlur(event);
	};

	const onFocusHandler: ISmartProps['onFocus'] = (
		event: FirstArgument<HTMLInputElement | ISmartProps['onFocus']>,
	) => {
		setFocused(true);
		setBlurred(false);
		if (onFocus) onFocus(event);
	};

	const inputHandlerCreatablePreset = (e: any) => {
		const nextOptions = options as [];
		if (!nextOptions.find((item: any) => item.id == e[0].id)) {
			const newOption = { label: e[0].label, id: e[0].id };
			nextOptions.push(newOption as never); // TODO: whaaaat!
		}
		setOptions(nextOptions);
	};

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const isFormatValid = (_searchText: string) => {
		//const result = /([A-Z0-9])\w/g.test(searchText);
		return true;
	};

	const setPreset = props.preset ? presets[props.preset] : {};

	return (
		<View
			{...setPreset}
			{...rest}
			value={value}
			onChange={onChangeHandler}
			onBlur={onBlurHandler}
			onFocus={onFocusHandler}
			isFocused={isFocused}
			onInputChange={onInputChangeHandler}
			error={!isValidFormat || props.error}
		/>
	);
};

export const Dropdown = withPermissions(EpoDropdown);
