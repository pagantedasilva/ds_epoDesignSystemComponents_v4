import React from 'react';
import { Skeleton as SkeletonUI } from 'baseui/skeleton';
import { ISmartProps } from './types';
import { overrides } from './overrides';

export type SkeletonProps = ISmartProps;

export const Skeleton = (props: ISmartProps) => {
	const { backgroundColor, borderRadius, rowHeight, ...rest } = props;
	return <SkeletonUI {...rest} overrides={overrides(backgroundColor, borderRadius, rowHeight)} />;
};
