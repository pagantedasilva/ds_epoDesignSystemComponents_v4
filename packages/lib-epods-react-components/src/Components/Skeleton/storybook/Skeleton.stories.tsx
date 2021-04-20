import React, { useState } from 'react';
import { useStyletron } from '../../../Themes';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Button } from '../../Button';
import { MIcon } from '../../Icon';
import MemoSkeleton, { DocSkeleton as Skeleton, IPropTypes } from './SkeletonDoc';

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

export const Info = (args: IPropTypes) => {
	return <Skeleton {...args} />;
};
