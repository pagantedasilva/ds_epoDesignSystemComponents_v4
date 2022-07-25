import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import { StatefulView } from './viewStateful';

export type ButtonGroupProps = Omit<ISmartProps, 'css'>;
export const ButtonGroup = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} />;
});

export const StatefulButtonGroup = (props: ISmartProps) => {
	return <StatefulView {...props} />;
};

export type StatefulButtonGroupProps = ISmartProps & { mode: 'radio' | 'checkbox', initialState: { selected: number } };