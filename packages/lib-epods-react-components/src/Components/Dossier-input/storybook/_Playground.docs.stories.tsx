import React from 'react';

import { DossierInput, DossierInputProps } from '..';

import { FormControl } from '../../Form-control';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { examplesJson, infoDescription } from './config/DocsConfig'
import { argTypes } from './config/argTypes'

export default {
	title: 'EPO/DossierInput',
	component: DossierInput,
	argTypes: argTypes,
	args: {
		story: "prod"
	},
	parameters: {
		...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes)
	},
};

export const PlaygroundLite = ({ searchResult, recentOpenedDossiers, ...args }: DossierInputProps) => {
	return (
		<div style={{ height: '360px' }}>
			<FormControl label="Dossier input">
				<DossierInput
					{...args}
					searchResult={searchResult}
					recentOpenedDossiers={recentOpenedDossiers}
					onSelectDossier={value => console.log('Dossier selected: ', value)}
				/>
			</FormControl>
		</div>
	);
};
