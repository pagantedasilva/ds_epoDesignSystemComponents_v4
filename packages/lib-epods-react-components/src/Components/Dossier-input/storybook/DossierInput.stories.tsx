import React, { useState } from 'react';

import { DossierInput, DossierInputProps } from '..';

import { DossierOption } from '../types';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';
import { FormControl } from '../../Form-control';
import { useStyletron } from '../../../Themes';
import { Value } from '../../Dropdown/types';

export default {
	title: 'Form/DossierInput',
	component: DossierInput,
	argTypes: {
		readOnly: { table: { category: 'Options' } },
		error: { table: { category: 'Options' } },
		disabled: { table: { category: 'Options' } },
		positive: { table: { category: 'Options' } },
		firstUser: { table: { category: 'Options' } },
		searchValue: { table: { category: 'Options' } },
		externalLink: { table: { category: 'Options' } },
		externalLinkLabel: { table: { category: 'Options' } },
		searchResult: { table: { category: 'Options' } },
		recentOpenedDossiers: { table: { category: 'Options' } },
		onSearchTrigger: { table: { category: 'Events' } },
		onSelectDossier: { table: { category: 'Events' } },
		...getStorybookBaseTableConfig,
		...getStorybookFormTableConfig,
	},
	parameters: {
		actions: {},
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

const searchResults: DossierOption[] = [
	{ label: 'EP123124', id: 1 },
	{ label: 'EX1231321', id: 2 },
	{ label: 'EX1231323', id: 3 },
	{ label: 'EX1231324', id: 4 },
	{ label: 'EX1231325', id: 5 },
	{ label: 'EX1231326', id: 6 },
	{ label: 'EX1231327', id: 7 },
	{ label: 'EX1231328', id: 8 },
	{ label: 'EX1231329', id: 9 },
];

export const Info = (args: DossierInputProps) => {
	const [value, setValue] = React.useState();
	return (
		<DossierInput
			searchResult={searchResults}
			onSelectDossier={value => {
				console.log('Dossier selected: ', value);
				setValue(value);
			}}
			onSearchTrigger={value => {
				console.log('onSearchTrigger', value);
			}}
			data-testid="epo-dossier-input"
			{...args}
		/>
	);
};

export const Disabled = (args: DossierInputProps) => {
	return <DossierInput searchResult={searchResults} disabled {...args} />;
};

export const Positive = (args: DossierInputProps) => {
	return (
		<DossierInput searchResult={searchResults} positive initialValue={{ label: 'EX1231321', id: 2 }} {...args} />
	);
};

export const Error = (args: DossierInputProps) => {
	return (
		<DossierInput
			searchResult={searchResults}
			error
			initialValue={{ label: 'EX1231321', id: 2 }}
			onSelectDossier={value => console.log('Dossier selected: ', value)}
		/>
	);
};

export const ReadOnly = (args: DossierInputProps) => {
	return (
		<DossierInput
			searchResult={searchResults}
			readOnly
			initialValue={{ label: 'EX1231321', id: 2 }}
			onSelectDossier={value => console.log('Dossier selected: ', value)}
		/>
	);
};

export const NoResults = (args: DossierInputProps) => {
	return (
		<DossierInput
			searchResult={[]}
			recentOpenedDossiers={[]}
			onSelectDossier={value => console.log('Dossier selected: ', value)}
		/>
	);
};

export const FirstUser = (args: DossierInputProps) => {
	return (
		<DossierInput searchResult={[]} firstUser onSelectDossier={value => console.log('Dossier selected: ', value)} />
	);
};
