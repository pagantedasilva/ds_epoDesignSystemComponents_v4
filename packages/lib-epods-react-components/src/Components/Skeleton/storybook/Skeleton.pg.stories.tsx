import React from 'react';

import { Skeleton as _Skeleton, IPropTypes } from './SkeletonDoc';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
export default {
	title: 'Drupal/Information/Skeleton',
	component: _Skeleton,
	argTypes: {
		height: {
			table: { category: 'Layout' },
			control: { type: 'text' },
			name: (
				<>
					{'height'} <small style={{ color: '#666' }}>{'(e.g.: 100px)'}</small>
				</>
			),
		},
		width: {
			table: { category: 'Layout' },
			control: { type: 'text' },
			name: (
				<>
					{'width'} <small style={{ color: '#666' }}>{'(e.g.: 200px)'}</small>
				</>
			),
		},

		rows: { table: { category: 'Layout' } },
		rowHeight: {
			table: { category: 'Layout' },
			control: { type: 'text' },
			name: (
				<>
					{'rowHeight'} <small style={{ color: '#666' }}>{'(e.g.: 20px)'}</small>
				</>
			),
		},
		borderRadius: {
			table: { category: 'Layout' },
			control: { type: 'text' },
			name: (
				<>
					{'borderRadius'} <small style={{ color: '#666' }}>{'(e.g.: 4px)'}</small>
				</>
			),
		},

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
					<style>{playgroundStyles}</style>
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
