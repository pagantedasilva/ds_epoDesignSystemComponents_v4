import React from 'react';
import { ISmartProps, IOpenInterface } from './types';
import View from './view';
import { withPermissions } from '../../hoc/withPermissions';
import { withTooltip } from '../../hoc/withTooltip';
import { withStyletron } from '../../hoc/withStyletron';

type EpoType = ISmartProps;

export const EpoButton = (props: EpoType & IOpenInterface) => {
	const { onClick, ...rest } = props;

	

	const onClickHandler = (event: Event) => {
		if (onClick) onClick(event as any);
	};

	return <View {...rest} onClick={(event: any) => onClickHandler(event)} />;
};
export const PermButton = withPermissions(EpoButton);
export const Button = withTooltip(PermButton);
export const StButton = withStyletron(Button);
