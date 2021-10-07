import React from 'react';

import { DocDossierInput as DossierInput, IPropTypes } from './DossierInputDoc';

import { DossierOption } from '../types';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

export default {
	title: 'Form/DossierInput',
	component: DossierInput,
	argTypes: {
		readOnly: { table: { category: 'Options' } },
		error: { table: { category: 'Options' } },
		disabled: { table: { category: 'Options' } },
		positive: { table: { category: 'Options' } },
		firstUser: { table: { category: 'Options' } },
		hideExternalLinkIcon: { table: { category: 'Options' } },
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

export const Info = (args: IPropTypes) => {
	const [value, setValue] = React.useState();
	return (
		<DossierInput
			searchResult={searchResults}
			onSelectDossier={value => {
				console.log('Dossier selected: ', value);
				setValue(value);
			}}
			data-testid="epo-dossier-input"
			//value={value}
			{...args}
		/>
	);
};

export const Disabled = (args: IPropTypes) => {
	return <DossierInput searchResult={searchResults} disabled initialSearchValue="EX1231321" {...args} />;
};

export const Positive = (args: IPropTypes) => {
	return <DossierInput searchResult={searchResults} positive initialSearchValue="EX1231321" {...args} />;
};

export const Error = (args: IPropTypes) => {
	return (
		<DossierInput
			searchResult={searchResults}
			error
			initialSearchValue="EX1231321"
			onSelectDossier={value => console.log('Dossier selected: ', value)}
		/>
	);
};

export const ReadOnly = (args: IPropTypes) => {
	return (
		<DossierInput
			searchResult={searchResults}
			readOnly
			initialSearchValue="EP123124"
			onSelectDossier={value => console.log('Dossier selected: ', value)}
		/>
	);
};

export const WithoutExternalIcon = (args: IPropTypes) => {
	return (
		<DossierInput
			searchResult={searchResults}
			initialSearchValue="EX1231321"
			onSelectDossier={value => console.log('Dossier selected: ', value)}
			hideExternalLinkIcon
		/>
	);
};

export const NoResults = (args: IPropTypes) => {
	return (
		<DossierInput
			searchResult={[]}
			initialSearchValue="EX1231321"
			onSelectDossier={value => console.log('Dossier selected: ', value)}
		/>
	);
};

export const FirstUser = (args: IPropTypes) => {
	return (
		<DossierInput searchResult={[]} firstUser onSelectDossier={value => console.log('Dossier selected: ', value)} />
	);
};
