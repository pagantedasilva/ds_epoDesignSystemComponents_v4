// import { StatefulButtonGroupProps as _StatefulButtonGroupProps } from 'baseui/button-group';
import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type ButtonGroupProps = Omit<ISmartProps, 'css'>;
export const ButtonGroup = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} />;
});

// export type StatefulButtonGroupProps = ISmartProps & { mode: 'radio' | 'checkbox', initialState: { selected: number } } &
// 	Omit<Omit<_StatefulButtonGroupProps, 'kind'>, 'children'>;

// export const StatefulButtonGroup = (props: StatefulButtonGroupProps) => {
// 	return <StatefulView {...props} />;
// };