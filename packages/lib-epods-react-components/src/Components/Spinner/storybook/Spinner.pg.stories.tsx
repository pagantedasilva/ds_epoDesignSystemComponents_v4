import React from 'react';

import { DocSpinner as _Spinner, IPropTypes } from './SpinnerDoc';
import '@epo/css-framework/lib/index.min.css';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
export default {
	title: 'Drupal/Information/Spinner',
	component: _Spinner,
	argTypes: {
		presetSize: { table: { category: 'Theming and size' }, options: ['small', 'medium', 'large'] },
		size: {
			table: { category: 'Theming and size' },
			type: 'number',
			name: (
				<>
					{'size'} <small style={{ color: '#666' }}>{'(e.g.: 32px)'}</small>
				</>
			),
		},
		theme: { table: { category: 'Theming and size' }, options: ['default', 'error', 'positive', 'warning'] },
		...getStorybookBaseTableConfig,
		id: { table: { disable: true, category: 'Root item properties' } },
		'root-ref': { table: { disable: true, category: 'Root item properties' } },
		'root-role': { table: { disable: true, category: 'Root item properties' } },
		'root-tabindex': { table: { disable: true, category: 'Root item properties' } },
		'root-props': { table: { disable: true, category: 'Root item properties' } },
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
		<_Spinner {...args}></_Spinner>
	</div>
);
