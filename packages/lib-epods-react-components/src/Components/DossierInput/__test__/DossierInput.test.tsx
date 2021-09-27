import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { DossierInput } from '..';
import { DossierOption } from '../types';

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

describe.only('Dossier input component', () => {
	test('is rendered', () => {
		const DossierInputWithTheme = wrappedWithTheme(
			<DossierInput
				searchResult={searchResults}
				recentOpenedDossiers={recentOpenedDossiers}
				onSearchTrigger={value => console.log('searching...', value)}
				onSelectDossier={value => console.log('Dossier selected: ', value)}
				data-testid="epo-dossier-input"
			/>,
		);
		render(<DossierInputWithTheme />);

		expect(screen.getByTestId('epo-dossier-input')).toBeInTheDocument();
	});

	test('is opens the modal when the expand icon is clicked', async () => {
		const DossierInputWithTheme = wrappedWithTheme(
			<DossierInput
				searchResult={searchResults}
				recentOpenedDossiers={recentOpenedDossiers}
				onSearchTrigger={value => console.log('searching...', value)}
				onSelectDossier={value => console.log('Dossier selected: ', value)}
				data-testid="epo-dossier-input"
			/>,
		);
		render(<DossierInputWithTheme />);

		await fireEvent.click(screen.getByLabelText('Open modal'));

		expect(screen.getByText('See all results')).toBeInTheDocument();
	});

	test('is opens the modal when typing in the input', async () => {
		const DossierInputWithTheme = wrappedWithTheme(
			<DossierInput
				searchResult={searchResults}
				recentOpenedDossiers={recentOpenedDossiers}
				onSearchTrigger={value => console.log('searching...', value)}
				onSelectDossier={value => console.log('Dossier selected: ', value)}
				data-testid="epo-dossier-input"
			/>,
		);
		render(<DossierInputWithTheme />);

		const input = screen.getByLabelText('Search dossier');

		await fireEvent.change(input, { target: { value: 'aa' } });

		expect(screen.getByText('See all results')).toBeInTheDocument();
	});

	test('is opens the modal with the first user text', async () => {
		const DossierInputWithTheme = wrappedWithTheme(
			<DossierInput
				searchResult={searchResults}
				recentOpenedDossiers={recentOpenedDossiers}
				onSearchTrigger={value => console.log('searching...', value)}
				onSelectDossier={value => console.log('Dossier selected: ', value)}
				firstUser
				data-testid="epo-dossier-input"
			/>,
		);
		render(<DossierInputWithTheme />);

		const input = screen.getByLabelText('Search dossier');

		await fireEvent.change(input, { target: { value: 'aa' } });

		expect(screen.getByText('Hi there! First time usage? No worries')).toBeInTheDocument();
	});

	test('is opens the modal with no results', async () => {
		const DossierInputWithTheme = wrappedWithTheme(
			<DossierInput
				searchResult={[]}
				onSearchTrigger={value => console.log('searching...', value)}
				onSelectDossier={value => console.log('Dossier selected: ', value)}
				data-testid="epo-dossier-input"
			/>,
		);
		render(<DossierInputWithTheme />);

		const input = screen.getByLabelText('Search dossier');

		await fireEvent.change(input, { target: { value: 'aa' } });

		expect(screen.getByText('Oh! No search results found in your files')).toBeInTheDocument();
	});
});
