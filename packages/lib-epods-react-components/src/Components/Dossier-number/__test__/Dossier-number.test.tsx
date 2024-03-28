import React from 'react';
import { render, screen, cleanup, fireEvent , waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import { DossierNumber, DossierNumberProps } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { keyboard } from '@testing-library/user-event/dist/keyboard';

describe('Dossier number component', () => {
	const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
	const mockonItemSelect = jest.fn((item) => {(item + ' was selected by selecting an item')});
	const mockonInputSelect = jest.fn((item) => {(item + ' was selected from input')});
	const mockonButtonClick = jest.fn((item) => {(item + ' was selected by clicking on action button')});
	
	const DossierNmb = ({ ...args }: DossierNumberProps) => {
		const [result, setResult] = React.useState('');
		return <div className="p-m d-flex align-items-center">
			<DossierNumber {...args}
				autoFocus
				inputPlaceholder='Enter number'
				actionButtonTooltip="Open"
				onItemSelect = {mockonItemSelect}
				onInputSelect={mockonInputSelect}
				onButtonClick={mockonButtonClick}
			/>
			<div>
				{result ? <p className='ml-m'>{result}</p>: null}
			</div>
		</div>
	}
	const DossierNumberWithTheme = wrappedWithTheme(<DossierNmb dossiers={dossiers} />);

	afterEach(() => {
		jest.clearAllMocks();
		cleanup();
	});
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<DossierNumberWithTheme />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('should match snapshot', () => {
		const { getByTestId } = render(<DossierNumberWithTheme />);
		expect( getByTestId('epo-dossier-number') ).toMatchSnapshot();
	});

	xtest('should have focus on input when rendered and show list', () => {
		render(<DossierNumberWithTheme />);
		expect(screen.getByTestId('epo-dossier-input')).toHaveFocus();
		expect(screen.getByTestId('dossier-number-list')).toBeInTheDocument();
	});

	xtest('should show dossier list when is clicked', () => {
		render(<DossierNumberWithTheme />);
		expect(screen.getByTestId('epo-dossier-input')).toBeInTheDocument();
		fireEvent.click(screen.getByLabelText('Enter number'));
		expect(screen.getByTestId('dossier-number-list').textContent).toBe(dossiers.join(''));
		// expect(screen.getByText('Recently opened')).toBeInTheDocument();
	});

	xtest('should hide dossier list when dossier search', () => {
		render(<DossierNumberWithTheme />);
		// expect(screen.getByTestId('dossier-number-list')).toBeInTheDocument();
		fireEvent.click(screen.getByLabelText('Enter number'));
		expect(screen.getByTestId('dossier-number-list').textContent).toBe(dossiers.join(''));
		const searchDossier: HTMLElement = screen.getByLabelText('Enter number');
		expect(searchDossier).toBeDefined();
		userEvent.type(searchDossier, 'testquery{enter}');
		expect(screen.getByTestId('dossier-number-list')).not.toBeInTheDocument();
	});
	
	test('onInputSelect is triggered with Enter key', () => {
		render(<DossierNumberWithTheme />);
		const searchDossier: HTMLElement = screen.getByLabelText('Enter number');
		expect(searchDossier).toBeDefined();
		userEvent.type(searchDossier, 'testquery{enter}');
		expect(mockonInputSelect).toHaveBeenCalled();
	});
	
	xtest('onInputSelect is triggered with NumpadEnter key', () => {
		render(<DossierNumberWithTheme />);
		const searchDossier: HTMLElement = screen.getByLabelText('Enter number');
		expect(searchDossier).toBeDefined();
		// userEvent.type(searchDossier, 'testagain{numpadenter}');
		userEvent.type(searchDossier, 'testagain');
		keyboard('{NumpadEnter}');
		expect(mockonInputSelect).toHaveBeenCalled();
	});

	// Tab should close list? and unfocus input

	xtest('should focus other list dossier number when pressed Arrow Up/Down', () => {
		render(<DossierNumberWithTheme />);
		const searchDossier: HTMLElement = screen.getByLabelText('Enter number');
		expect(searchDossier).toBeDefined();
		userEvent.type(searchDossier, '15{ArrowDown}');
		const dossiersFound = screen.getAllByRole('listitem');
		expect(dossiersFound.length).toBe(2);
		expect(dossiersFound[1]).toHaveFocus();
	});

	xtest('should search dossier number when pressed Enter on dossier list item', () => {
		render(<DossierNumberWithTheme />);
		expect(mockonItemSelect).toHaveBeenCalled();
	});

	// click outside

	test('tooltip is rendered on hover', async () => {
		// const { container } = render(<DossierNumberWithTheme />);
		// const button = container.querySelector("button[aria-label='Enter number']");
		render(<DossierNumberWithTheme />);
		const button = screen.getByRole('button');
		expect(button).toBeInTheDocument();
		if (button) {
			fireEvent.mouseOver(button);
		}
		await new Promise(r => setTimeout(r, 500));
		expect(screen.getByRole('tooltip')).toBeInTheDocument();
	});

	// listPlacement
	// w context menu button
	// error state
	// size min; compact; default
});
