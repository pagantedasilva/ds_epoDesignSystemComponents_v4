import React from 'react';
import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { DossierInput } from '..';
import { DossierOption } from '../types';
import { EXAMPLE_OF_DOSSIER_FORMATS_MESSAGE, NO_RESULTS_FROUND_MESSAGE } from '../constants';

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

describe.only('Dossier-input component', () => {
	const DossierInputWithThemeDefault = wrappedWithTheme(
		<DossierInput
			searchResult={searchResults}
			recentOpenedDossiers={recentOpenedDossiers}
			onSearchTrigger={value => console.log('searching...', value)}
			onSelectDossier={value => console.log('Dossier selected: ', value)}
			data-testid="epo-dossier-input"
		/>,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DossierInputWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		render(<DossierInputWithThemeDefault />);
		expect(screen.getByTestId('epo-dossier-input')).toBeInTheDocument();
	});

	test('opens the modal when the expand icon is clicked', async () => {
		render(<DossierInputWithThemeDefault />);

		await fireEvent.click(screen.getByLabelText('Open modal'));
		expect(screen.getByText('Search')).toBeInTheDocument();
	});

	xtest('opens the modal when typing in the input', async () => {
		render(<DossierInputWithThemeDefault />);
		const input = screen.getByLabelText('Search dossier');

		await fireEvent.change(input, { target: { value: 'aa' } });
		expect(screen.getByText('Oh! No search results found in your files')).toBeInTheDocument();
	});

	test('opens the modal with the first user text', async () => {
		const DossierInputWithTheme = wrappedWithTheme(
			<DossierInput
				searchResult={searchResults}
				recentOpenedDossiers={recentOpenedDossiers}
				onSearchTrigger={value => console.log('searching...', value)}
				onSelectDossier={value => console.log('Dossier selected: ', value)}
				data-testid="epo-dossier-input"
				firstUsage
			/>,
		);
		render(<DossierInputWithTheme />);
		const input = screen.getByLabelText('Search dossier');

		await fireEvent.change(input, { target: { value: 'aa' } });
		expect(screen.getByText(EXAMPLE_OF_DOSSIER_FORMATS_MESSAGE)).toBeInTheDocument();
	});

	test('opens the modal with no results', async () => {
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
		expect(screen.getByText(NO_RESULTS_FROUND_MESSAGE)).toBeInTheDocument();
	});

	xtest('is rendered with base icons', async () => {
		const { container } = render(<DossierInputWithThemeDefault />);
		const input = screen.getByLabelText('Search dossier');

		expect(container.querySelector('.icon-keyboard_arrow_down')).toBeInTheDocument();
		await fireEvent.click(screen.getByLabelText('Open modal'));
		await fireEvent.change(input, { target: { value: 'aa' } });
		expect(container.querySelector('.icon-keyboard_arrow_up')).toBeInTheDocument();
		expect(container.querySelector('.icon-search')).toBeInTheDocument();
		//expect(container.querySelector('.icon-open_in_new')).toBeInTheDocument(); // there is no longer the open folder icon as default
	});
});
