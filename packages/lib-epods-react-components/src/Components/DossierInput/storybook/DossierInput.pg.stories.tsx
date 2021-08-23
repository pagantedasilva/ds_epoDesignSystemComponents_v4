import React from 'react';

import { DocDossierInput as DossierInput, IPropTypes } from './DossierInputDoc';
import { getStorybookBaseTableConfig, getStorybookFormTableConfig } from '../../../Utilities/types/SharedProps';

import { Primary, ArgsTable, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
import { DossierOption } from '../types';

export default {
	title: 'Drupal/Forms/DossierInput',
	component: DossierInput,
	argTypes: {
		readOnly: { table: { category: 'Options' } },
		error: { table: { category: 'Options' } },
		disabled: { table: { category: 'Options' } },
		positive: { table: { category: 'Options' } },
		firstUser: { table: { category: 'Options' } },
		hideDossierIcon: { table: { category: 'Options' } },
		searchValue: { table: { category: 'Options' } },
		externalLink: { table: { category: 'Options' } },
		externalLinkLabel: { table: { category: 'Options' } },
		size: { table: { category: 'Options' } },
		searchResult: { table: { category: 'Options' } },
		recentOpenedDossiers: { table: { category: 'Options' } },
		onSearchTrigger: { table: { category: 'Events' } },
		onSelectDossier: { table: { category: 'Events' } },
		...getStorybookBaseTableConfig,
		...getStorybookFormTableConfig,
	},
	parameters: {
		docs: {
			page: () => (
				<div className="docstable">
					<style>
						{`
						.docblock-argstable-body tr[title*="Hide"] td:first-child span {
							color: #333333;
							text-transform: none;
							font-size: var(--epods--font-size-p);
							font-family: var(--epods--font-secondary-semibold);
							font-weight: 100;
							letter-spacing: 0;
						}

						.docblock-argstable-body tr[title*="Hide"] td {
							background: #f7f7f7 !important;
							border-bottom: 0.1rem solid #d9d9d9;
						}

						.docblock-argstable-body tr:not([title*="Hide"]) td:first-child span {
							font-weight: 100;
						}

						tbody.docblock-argstable-body {
							border-radius: 0 !important;
							box-shadow: 0 0 0 0.1rem var(--epods--color-bluegrey-100) !important;
						}

						.sbdocs.sbdocs-preview {
							border: 0.1rem solid var(--epods--color-bluegrey-100) !important;
							box-shadow: none;
							border-radius: 0;
						}

						.os-content {
							padding-left: 0.6rem !important;
							background: #f7f7f7;
							border-bottom: 0.1rem solid #d9d9d9;
						}

						button[title="Reset controls"] {
    border-radius: 0.4rem;
    height: 3rem;
    margin-top: -0.6rem;
    background: white;
    color: var(--epods--color-bluegrey-500);
}

thead.docblock-argstable-head tr th {
    color: #333 !important;
}

.os-content pre {
    background: #333;
    margin-left: -0.6rem;
}
.os-content button {

							height: 3rem;
							width: 3rem;
							border-radius: 0;
							margin-top: 0.5rem;
							margin-left: 0;

							color: #333;
						}

						.sbdocs.sbdocs-preview {
							margin-top: 0;
						}
						.sbdocs.sbdocs-content {max-width: none;width: 99.6%;} .sbdocs.sbdocs-wrapper{padding: 0}  #anchor--drupal-overlays-dialog--info     {position: relative; z-index: 100;} .docstable table tr th:not(:first-child):not(:last-child), .docstable table tr td:not(:first-child):not(:last-child) { display: none }
						`}
					</style>
					<Primary />
					<ArgsTable story={PRIMARY_STORY} />
				</div>
			),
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

export const PlaygroundLite = (args: IPropTypes) => {
	return (
		<>
			<DossierInput
				searchResult={searchResults}
				recentOpenedDossiers={recentOpenedDossiers}
				onSearchTrigger={value => console.log('searching...', value)}
				onSelectDossier={value => console.log('Dossier selected: ', value)}
				{...args}
			/>
		</>
	);
};
