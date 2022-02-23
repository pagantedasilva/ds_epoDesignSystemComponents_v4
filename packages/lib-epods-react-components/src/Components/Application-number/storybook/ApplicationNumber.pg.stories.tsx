import React from 'react';

import { ApplicationNumber } from '../index';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { IDummyProps } from '../types';

export default {
	title: 'Drupal/Information/ApplicationNumber',
	component: ApplicationNumber,
	argTypes: {
		language: { table: { category: 'Layout' } },
		phase: { table: { category: 'Layout' } },
		number: { table: { category: 'Layout' } },
		dossierNumber: { table: { category: 'Layout' } },
		contextMenu: { table: { disable: true } },
		procedureType: { table: { category: 'Layout' }, control: { type: 'select' }, options: ['a', 'b'] },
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

export const PlaygroundLite = ({ phase = 'search', number = 'PCT 1234 567 89', ...args }: IDummyProps) => (
	<div className="p-m">
		<ApplicationNumber {...args} number={number} phase={phase} />
	</div>
);
