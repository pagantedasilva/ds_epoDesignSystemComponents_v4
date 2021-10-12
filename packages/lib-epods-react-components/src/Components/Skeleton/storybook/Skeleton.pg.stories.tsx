import React from 'react';

import { DocSkeleton as _Skeleton, IPropTypes } from './SkeletonDoc';
import '@epo/css-framework/lib/index.min.css';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
export default {
	title: 'Drupal/Information/Skeleton',
	component: _Skeleton,
	argTypes: {
		height: { table: { category: 'Layout' } },
		width: { table: { category: 'Layout' } },
		rows: { table: { category: 'Layout' } },
		rowHeight: { table: { category: 'Layout' } },
		borderRadius: { table: { category: 'Layout' } },
		animation: { table: { category: 'Behaviour' } },
		overrides: { table: { disable: true } },
		id: { table: { disable: true, category: 'Root item properties' } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		mode: { table: { disable: true } },
		key: { table: { disable: true } },
		className: { table: { disable: true } },
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{playgroundStyles}
					</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
		},
	},
};

export const PlaygroundLite = ({ ...args }: IPropTypes) => (
	<div className="p-m">
		<_Skeleton {...args}></_Skeleton>
	</div>
);
