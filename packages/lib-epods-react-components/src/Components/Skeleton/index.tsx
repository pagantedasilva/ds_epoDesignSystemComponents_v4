import React from 'react';
import { Skeleton as SkeletonUI } from 'baseui/skeleton';
import { ISmartProps } from './types';
import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';

export type SkeletonProps = ISmartProps;

export const Skeleton = React.forwardRef((props: ISmartProps, ref: any) => {
	const { backgroundColor, borderRadius, rowHeight, overrides, ...rest } = props;
	return (
		<SkeletonUI
			{...rest}
			ref={ref}
			overrides={
				overrides
					? mergeOverrides(customOverrides(backgroundColor, borderRadius, rowHeight), overrides as any)
					: customOverrides(backgroundColor, borderRadius, rowHeight)
			}
		/>
	);
});
