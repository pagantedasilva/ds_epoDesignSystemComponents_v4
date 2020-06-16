import React from 'react';
import { ISmartProps } from './types';
import View from './view';
import { withPermissions } from '../../hoc/withPermissions';
import { withTooltip } from '../../hoc/withTooltip';
import { withStyletron } from '../../hoc/withStyletron';

type EpoType = ISmartProps;

export const EpoButton = (props: EpoType) => {
	const { onClick, ...rest } = props;

	const onClickHandler = (event: React.FormEvent<HTMLInputElement>) => {
		if (onClick) onClick(event);
	};

	return <View {...rest} onClick={(event: any) => onClickHandler(event)} />;
};
export const PermButton = withPermissions(EpoButton);
export const Button = withTooltip(PermButton);
export const StButton = withStyletron(Button);
