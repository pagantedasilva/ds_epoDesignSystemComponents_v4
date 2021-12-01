import React from 'react';
import { ISmartProps, KIND as IKind } from './types';
import { View } from './view';

export type FeedbackProps = ISmartProps;
export type KIND = IKind;

export const Feedback = React.forwardRef((props: ISmartProps, ref: any) => {
	return <View {...props} ref={ref} />;
});
