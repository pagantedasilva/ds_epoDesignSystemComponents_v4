import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
// import MemoSkeleton, { DocSkeleton as Skeleton, IPropTypes } from './SkeletonDoc';
import { Skeleton, SkeletonProps } from '..';

export default {
	title: 'Experimental/Skeleton',
	component: Skeleton,
	argTypes: {
		...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			source: {
				type: 'code', // It shows all code of story not only the button definition
			},
			description: {
				component: '',
			},
		},
	},
};

export const Info = (args: SkeletonProps) => {
	return <Skeleton {...args} />;
};
