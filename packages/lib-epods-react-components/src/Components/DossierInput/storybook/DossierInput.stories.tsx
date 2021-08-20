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
		hideDossierIcon: { table: { category: 'Options' } },
		searchValue: { table: { category: 'Options' } },
		size: { table: { category: 'Options' } },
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
	{ label: 'EX1231321', id: 3 },
	{ label: 'EX1231321', id: 4 },
	{ label: 'EX1231321', id: 5 },
	{ label: 'EX1231321', id: 6 },
	{ label: 'EX1231321', id: 7 },
	{ label: 'EX1231321', id: 8 },
	{ label: 'EX1231321', id: 9 },
	{ label: 'EX1231321', id: 10 },
];

const recentOpenedDossiers: DossierOption[] = [{ label: 'EX1231321', id: 'r1' }];

export const Info = (args: IPropTypes) => {
	return (
		<>
			<DossierInput
				searchResult={searchResults}
				recentOpenedDossiers={recentOpenedDossiers}
				onSearchTrigger={value => console.log('searching...', value)}
				onSelectDossier={value => console.log('Dossier selected: ', value)}
				data-testid="epo-dossier-input"
				{...args}
			/>
		</>
	);
};

export const Sizes = (args: IPropTypes) => {
	return (
		<>
			<DossierInput
				searchResult={searchResults}
				recentOpenedDossiers={recentOpenedDossiers}
				onSearchTrigger={value => console.log('searching...', value)}
				onSelectDossier={value => console.log('Dossier selected: ', value)}
				size="small"
			/>
			<DossierInput
				searchResult={searchResults}
				recentOpenedDossiers={recentOpenedDossiers}
				onSearchTrigger={value => console.log('searching...', value)}
				onSelectDossier={value => console.log('Dossier selected: ', value)}
				size="medium"
			/>
			<DossierInput
				searchResult={searchResults}
				recentOpenedDossiers={recentOpenedDossiers}
				onSearchTrigger={value => console.log('searching...', value)}
				onSelectDossier={value => console.log('Dossier selected: ', value)}
				size="large"
			/>
		</>
	);
};

export const Disabled = (args: IPropTypes) => {
	return (
		<>
			<DossierInput
				searchResult={searchResults}
				disabled
				searchValue="EX1231321"
				onSearchTrigger={value => console.log('searching...', value)}
				{...args}
			/>
		</>
	);
};

export const Positive = (args: IPropTypes) => {
	return (
		<>
			<DossierInput
				searchResult={searchResults}
				positive
				searchValue="EX1231321"
				onSearchTrigger={value => console.log('searching...', value)}
				{...args}
			/>
		</>
	);
};

export const Error = (args: IPropTypes) => {
	return (
		<>
			<DossierInput
				searchResult={searchResults}
				error
				searchValue="EX1231321"
				onSearchTrigger={value => console.log('searching...', value)}
			/>
		</>
	);
};

export const ReadOnly = (args: IPropTypes) => {
	return (
		<>
			<DossierInput
				searchResult={searchResults}
				readOnly
				searchValue="EX1231321"
				onSearchTrigger={value => console.log('searching...', value)}
			/>
		</>
	);
};

export const WithoutExternalIcon = (args: IPropTypes) => {
	return (
		<>
			<DossierInput
				searchResult={searchResults}
				searchValue="EX1231321"
				onSearchTrigger={value => console.log('searching...', value)}
				hideDossierIcon
			/>
		</>
	);
};

export const NoResults = (args: IPropTypes) => {
	return (
		<>
			<DossierInput
				searchResult={[]}
				searchValue="EX1231321"
				onSearchTrigger={value => console.log('searching...', value)}
			/>
		</>
	);
};

export const FirstUser = (args: IPropTypes) => {
	return (
		<>
			<DossierInput searchResult={[]} firstUser onSearchTrigger={value => console.log('searching...', value)} />
		</>
	);
};
