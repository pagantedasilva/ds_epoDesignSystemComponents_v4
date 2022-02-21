import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';
import * as meta from '../../meta-data.json';

export type SpinnerProps = ISmartProps;

export const Spinner = React.forwardRef(({ ...props }: SpinnerProps, ref: any) => {
	return <View
		ref={ref}
		role="alert"
		aria-label="loading"
		data-epo={`epo-spinner-${meta.version}`}
		{...{ part: `epo-spinner-${meta.version}` }}
		{...props}
	/>;
});
