import React from 'react';
import { Skeleton as SkeletonUI } from 'baseui/skeleton';
import { ISkeletonProps } from './doc';
import { overrides } from './overrides';

export const Skeleton = (props: ISkeletonProps) => {
	const { backgroundColor, borderRadius, rowHeight, ...rest } = props;
	return (
		<SkeletonUI
			{...rest}
			overrides={overrides(backgroundColor, borderRadius, rowHeight)}
		/>
	);
};
