import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { OnChangeParams, TYPE } from 'baseui/select';
import { Client as Styletron } from 'styletron-engine-atomic';

import { ISmartProps, ISmartState } from './types';
import View from './view';
import { FirstArgument } from 'utils/types/Misc';
import { withPermissions } from '../../hoc';
import { withStyletron } from '../../hoc/withStyletron';

export const EpoDropdown = (props: ISmartProps) => {
	const { onChange, onInputChange, onBlur, ...rest } = props;

	const [value, setValue] = useState<ISmartState['value']>([]);
	const [isBlurred, setBlurred] = useState<ISmartState['isBlurred']>(false);
	const [isDirty, setDirty] = useState<ISmartState['isDirty']>(false);
	const [searchText, setSearchText] = useState<ISmartState['searchText']>('');
	const [isValidFormat, setIsValidFormat] = useState<ISmartState['isValidFormat']>(false);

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
	}, [value, searchText]);

	const onChangeHandler: ISmartProps['onChange'] = (params: FirstArgument<ISmartProps['onChange']>) => {
		const text = params.value && params.value.length ? params.value[0].label : '';
		const isValid = isFormatValid(text);
		setValue([...params.value]);
		setSearchText(text);
		setDirty(true);

		if (isValid && onChange) onChange(params);
	};

	const onInputChangeHandler: ISmartProps['onInputChange'] = (event: React.FormEvent<HTMLInputElement>) => {
		const text = event.currentTarget.value;
		setSearchText(text);
		if (onInputChange) onInputChange(event);
	};

	const onBlurHandler: ISmartProps['onBlur'] = (event: FirstArgument<HTMLInputElement | ISmartProps['onBlur']>) => {
		setBlurred(true);
		if (onBlur) onBlur(event);
	};

	const isFormatValid = (_searchText: string) => {
		//const result = /([A-Z0-9])\w/g.test(searchText);
		return true;
	};

	return (
		<View
			{...rest}
			value={value}
			onChange={onChangeHandler}
			onBlur={onBlurHandler}
			onInputChange={onInputChangeHandler}
			error={!isValidFormat || props.error}
		/>
	);
};

export const Dropdown = withPermissions(EpoDropdown);
