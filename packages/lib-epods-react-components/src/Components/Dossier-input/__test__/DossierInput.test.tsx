import React from 'react';
import { fireEvent, render, screen, cleanup, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { DossierInput } from '..';
import { DossierOption } from '../types';
import { EXAMPLE_OF_DOSSIER_FORMATS_MESSAGE, NO_RESULTS_FROUND_MESSAGE } from '../constants';

const searchResults: DossierOption[] = [
  { label: 'EP123124', id: 'EP123124' },
  { label: 'EX1241321', id: 'EX1241321' },
  { label: 'EX1231381', id: 'EX1231381' },
  { label: 'EX1831321', id: 'EX1831321' },
  { label: 'EX2235324', id: 'EX2235324' },
  { label: 'EX1231321', id: 'EX1231321' },
  { label: 'EX1131321', id: 'EX1131321' },
  { label: 'EX4231329', id: 'EX4231329' },
  { label: 'EX1231221', id: 'EX1231221' },
  { label: 'EX1231223', id: 'EX1231223' },
];

const recentOpenedDossiers: DossierOption[] = [{ label: 'EX1231321', id: 'r1' }];

describe('Dossier-input component', () => {
  const onSearch = jest.fn();
  const onDossierSelect = jest.fn();

  const DossierInputWithThemeDefault = wrappedWithTheme(
    <DossierInput
      searchResult={searchResults}
      recentOpenedDossiers={recentOpenedDossiers}
      onSearchTrigger={onSearch}
      onSelectDossier={onDossierSelect}
      data-testid="epo-dossier-input"
    />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<DossierInputWithThemeDefault />);
    const results = await axe(container);

    // 'Recent' and 'Search' labels are added as children in the list which does not have the role="option" because when we use the element with role="listbox" is mandatory to have this,
    // this comes from from dropdown (needs to be reviewed to see if it's possible to fix this acessability issue)
    // in the DossierInput component we just provide the options...
    const filteredViolations = results.violations.filter(
      (violation) => !['aria-required-children'].includes(violation.id)
    );
    expect(filteredViolations).toHaveLength(0);
  });

  test('is rendered with modal closed', async () => {
    render(<DossierInputWithThemeDefault />);
    expect(screen.getByTestId('epo-dossier-input')).toBeInTheDocument();
    expect(screen.getByLabelText('Search dossier')).toHaveAttribute('aria-expanded', 'false');
  });

  test('opens the modal when the expand icon is clicked', async () => {
    render(<DossierInputWithThemeDefault />);

    expect(screen.getByTestId('keyboard_arrow_down-icon')).toBeInTheDocument();
    userEvent.click(screen.getByTestId('epo-dropdown-icons-container'));

    await waitFor(() => {
      expect(screen.getByLabelText('Search dossier')).toHaveAttribute('aria-expanded', 'true');
    });
  });

  test('opens the modal when typing in the input', async () => {
    render(<DossierInputWithThemeDefault />);
    const input = screen.getByLabelText('Search dossier');

    await waitFor(() => {
      fireEvent.change(input, { target: { value: 'aa' } });
    });
    expect(onSearch).toHaveBeenCalled();
    expect(screen.getByText('Oh! No search results found in your files')).toBeInTheDocument();
  });

  test('opens the modal with the first usage text', async () => {
    const DossierInputWithTheme = wrappedWithTheme(
      <DossierInput
        searchResult={searchResults}
        recentOpenedDossiers={recentOpenedDossiers}
        onSearchTrigger={(value) => console.log('searching...', value)}
        onSelectDossier={(value) => console.log('Dossier selected: ', value)}
        data-testid="epo-dossier-input"
        firstUsage
      />
    );
    render(<DossierInputWithTheme />);
    const input = screen.getByLabelText('Search dossier');

    await waitFor(() => {
      fireEvent.change(input, { target: { value: 'aa' } });
    });
    expect(screen.getByText(EXAMPLE_OF_DOSSIER_FORMATS_MESSAGE)).toBeInTheDocument();
  });

  test('opens the modal with no results', async () => {
    const DossierInputWithTheme = wrappedWithTheme(
      <DossierInput
        searchResult={[]}
        onSearchTrigger={(value) => console.log('searching...', value)}
        onSelectDossier={(value) => console.log('Dossier selected: ', value)}
        data-testid="epo-dossier-input"
      />
    );
    render(<DossierInputWithTheme />);
    const input = screen.getByLabelText('Search dossier');

    await waitFor(() => {
      fireEvent.change(input, { target: { value: 'aa' } });
    });
    expect(screen.getByText(NO_RESULTS_FROUND_MESSAGE)).toBeInTheDocument();
  });

  test('should show recent dossier as search result when typing', async () => {
    render(<DossierInputWithThemeDefault />);
    const input = screen.getByLabelText('Search dossier');

    await waitFor(() => {
      fireEvent.change(input, { target: { value: 'EX12313' } });
    });

    expect(screen.getByLabelText('Menu').textContent).toBe(
      'Recent' + recentOpenedDossiers[0].label + 'Search' + searchResults[2].label + searchResults[5].label
    );
  });

  test('should change input value when option is selected from results', async () => {
    render(<DossierInputWithThemeDefault />);
    const input = screen.getByLabelText('Search dossier');

    fireEvent.change(input, { target: { value: 'EX12313' } });
    const dossierResults = screen.getAllByRole('option');
    await waitFor(() => {
      expect(dossierResults.length).toBe(3);
    });

    await waitFor(() => {
      fireEvent.click(dossierResults[1]);
    });
    expect(onDossierSelect).toHaveBeenCalled();
    expect(screen.getByTestId('epo-dropdown-single-value')).toHaveAttribute('value', dossierResults[1].textContent);
  });

  test('is rendered with base icons', async () => {
    const { container } = render(<DossierInputWithThemeDefault />);
    const input = screen.getByLabelText('Search dossier');

    expect(container.querySelector('.icon-keyboard_arrow_down')).toBeInTheDocument();
    fireEvent.change(input, { target: { value: 'aa' } });
    expect(container.querySelector('.icon-keyboard_arrow_up')).toBeInTheDocument();
    expect(container.querySelector('.icon-search')).toBeInTheDocument();
  });

  test('should show tooltip when hover custom button', async () => {
    const DossierInputWithCustomButton = wrappedWithTheme(
      <DossierInput
        customButton
        searchResult={searchResults}
        recentOpenedDossiers={recentOpenedDossiers}
        onSearchTrigger={onSearch}
        onSelectDossier={(value) => console.log('Dossier selected: ', value)}
        data-testid="epo-dossier-input"
      />
    );
    render(<DossierInputWithCustomButton />);
    const customButton = screen.getByLabelText('open dossier input');
    expect(customButton).toBeInTheDocument();

    userEvent.hover(customButton);
    await waitFor(() => {
      expect(screen.getByText('Open dossier')).toBeInTheDocument();
    });
  });
});
