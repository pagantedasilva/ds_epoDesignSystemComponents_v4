import React from 'react';

import { ApplicationNumber } from '../index';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { IDummyProps } from '../types';

export default {
	title: 'Drupal/Information/ApplicationNumber',
	component: ApplicationNumber,
	argTypes: {
		language: { table: { category: 'Layout' }, defaultValue: "EN" },
		phase: { table: { category: 'Layout' }, defaultValue: "search" },
		procedureType: { table: { category: 'Layout' }, defaultValue: "PCT" },
		number: { table: { category: 'Layout' }, defaultValue: "1234 567 89" },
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

export const PlaygroundLite = ({ phase, number, language, dossierNumber, procedureType }: IDummyProps) => (
	<div className="p-m">
		<ApplicationNumber procedureType={procedureType} number={number} phase={phase} language={language} dossierNumber={dossierNumber} />
	</div>
);
