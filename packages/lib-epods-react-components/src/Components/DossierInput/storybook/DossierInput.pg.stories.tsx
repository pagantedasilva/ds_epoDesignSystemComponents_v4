import React from 'react';

import { DocDossierInput as DossierInput, IPropTypes } from './DossierInputDoc';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { DossierOption } from '../types';
import { Input } from '../../Input';
import { FormControl } from '../../Form-control';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';

export default {
	title: 'Drupal/Forms/DossierInput',
	component: DossierInput,
	argTypes: {
		readOnly: { table: { category: 'Options' } },
		error: { table: { category: 'Options' } },
		disabled: { table: { category: 'Options' } },
		positive: { table: { category: 'Options' } },
		firstUser: { table: { category: 'Options' } },
		showExternalLinkIcon: { table: { category: 'Options' } },
		searchValue: { table: { disable: true } },
		externalLink: { table: { disable: true } },
		externalLinkLabel: { table: { disable: true } },
		size: { table: { disable: true } },
		searchResult: { table: { disable: true } },
		recentOpenedDossiers: { table: { disable: true } },
		onSearchTrigger: { table: { disable: true } },
		onSelectDossier: { table: { disable: true } },
		initialSearchValue: { table: { disable: true } },
		// -----------------------------------
		id: { table: { disable: true } },
		ref: { table: { disable: true } },
		className: { table: { disable: true } },
		'root-ref': { table: { disable: true } },
		'root-role': { table: { disable: true } },
		'root-tabindex': { table: { disable: true } },
		'root-props': { table: { disable: true } },
		name: { table: { disable: true } },
		tabIndex: { table: { disable: true } },
		'input-props': { table: { disable: true } },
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

export const PlaygroundLite = ({
	searchResult = [
		{ label: 'EP123124', id: 1 },
		{ label: 'EX1241321', id: 2 },
		{ label: 'EX1231381', id: 3 },
		{ label: 'EX1831321', id: 4 },
		{ label: 'EX2235324', id: 5 },
		{ label: 'EX1231321', id: 6 },
		{ label: 'EX1131321', id: 7 },
		{ label: 'EX4231329', id: 8 },
		{ label: 'EX1231321', id: 9 },
		{ label: 'EX1231323', id: 10 },
	],
	recentOpenedDossiers = [{ label: 'EX1231321', id: 'r1' }],
	...args
}: IPropTypes) => {
	return (
		<div style={{ height: '360px' }}>
			<FormControl label="Dossier input">
				<DossierInput
					searchResult={searchResult}
					recentOpenedDossiers={recentOpenedDossiers}
					onSelectDossier={value => console.log('Dossier selected: ', value)}
					{...args}
				/>
			</FormControl>
		</div>
	);
};
