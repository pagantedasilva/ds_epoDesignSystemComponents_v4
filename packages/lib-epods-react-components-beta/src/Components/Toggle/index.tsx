import React, { useState } from 'react';
import {
	ISmartProps,
	ISmartOwnStateToDummyProps,
	ISmartOwnProps,
	ISharedOwnProps,
	IDummyProps,
	IOpenInterface,
} from './types';
import { FirstArgument } from '../../Utilities/types/Misc';
import { View } from './view';
import { withPermissions } from '../../Utilities/hoc/withPermissions';

export const EpoToggle = (props: ISmartProps & IOpenInterface) => {
	const { onFocus, onBlur, ...rest } = props;
	const [isFocused, setFocused] = useState<ISmartOwnStateToDummyProps['isFocused']>(false);

	const onFocusHandler: ISmartProps['onFocus'] = (
		event: FirstArgument<HTMLInputElement | ISmartProps['onFocus']>,
	) => {
		setFocused(true);
		if (onFocus) onFocus(event);
	};

	const onBlurHandler: ISmartProps['onBlur'] = (event: FirstArgument<HTMLInputElement | ISmartProps['onBlur']>) => {
		setFocused(false);
		if (onBlur) onBlur(event);
	};

	return <View {...rest} onBlur={onBlurHandler} onFocus={onFocusHandler} isFocused={isFocused} />;
};

export const Toggle = withPermissions(EpoToggle);

export const EpoCheckbox = (props: ISmartProps) => {
	const { onFocus, onBlur, checkmarkType, ...rest } = props;
	const [isFocused, setFocused] = useState<ISmartOwnStateToDummyProps['isFocused']>(false);

	const onFocusHandler: ISmartProps['onFocus'] = (
		event: FirstArgument<HTMLInputElement | ISmartProps['onFocus']>,
	) => {
		setFocused(true);
		if (onFocus) onFocus(event);
	};

	const onBlurHandler: ISmartProps['onBlur'] = (event: FirstArgument<HTMLInputElement | ISmartProps['onBlur']>) => {
		setFocused(false);
		if (onBlur) onBlur(event);
	};

	return (
		<View {...rest} checkmarkType="default" onBlur={onBlurHandler} onFocus={onFocusHandler} isFocused={isFocused} />
	);
};

export const Checkbox = withPermissions(EpoCheckbox);
