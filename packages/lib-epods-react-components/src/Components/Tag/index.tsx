import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type TagProps = ISmartProps;

export const Tag = React.forwardRef((props: TagProps, ref: any) => {
	const { theme = 'blue-grey' } = props;

	return <View {...props} theme={theme} ref={ref} />;
});
