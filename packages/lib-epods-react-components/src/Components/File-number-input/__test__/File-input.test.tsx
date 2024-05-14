import React from 'react';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { FileNumberInput, FileNumberInputProps } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import userEvent from '@testing-library/user-event';
import { keyboard } from '@testing-library/user-event/dist/keyboard';
import { PLACEMENT } from 'baseui/popover';

describe('File Input component', () => {
	const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
	const mockonItemSelect = jest.fn((item) => {(item + ' was selected by selecting an item')});
	const mockonInputSelect = jest.fn((item) => {(item + ' was selected from input')});
	const mockonButtonClick = jest.fn((item) => {(item + ' was selected by clicking on action button')});
	
	const FileNumbInput = ({ ...args }: FileNumberInputProps) => {
		const [result, setResult] = React.useState('');
		return <div className="p-m d-flex align-items-center">
			<FileNumberInput {...args}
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
	const FileInputWithTheme = wrappedWithTheme(<FileNumbInput dossiers={dossiers} />);

	afterEach(() => {
		jest.clearAllMocks();
		cleanup();
	});
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<FileInputWithTheme />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('should match snapshot', () => {
		const { getByTestId } = render(<FileInputWithTheme />);
		expect( getByTestId('epo-file-number-input')).toMatchSnapshot();
	});

	// The cursor has to stay always in the input

	test('should show file list when is clicked', () => {
		render(<FileInputWithTheme />);
		expect(screen.getByRole('textbox')).toBeInTheDocument();
		userEvent.click(screen.getByLabelText('Enter number'));
		expect(screen.getByTestId('epo-fileinput-recent-list').textContent).toBe(dossiers.join(''));
	});

	test('should hide file list when typing in input', () => {
		render(<FileInputWithTheme />);
		const searchFile: HTMLElement = screen.getByRole('textbox');
		expect(searchFile).toBeDefined();
		userEvent.click(searchFile);
		expect(screen.getByTestId('epo-fileinput-recent-list').textContent).toBe(dossiers.join(''));
		userEvent.type(searchFile, 'testquery{enter}');
		expect(screen.queryAllByRole('listitem').length).toBe(0);
	});
	
	test('onInputSelect is triggered with Enter key', () => {
		render(<FileInputWithTheme />);
		const searchFile: HTMLElement = screen.getByRole('textbox');
		expect(searchFile).toBeDefined();
		userEvent.type(searchFile, 'testquery{enter}');
		expect(mockonInputSelect).toHaveBeenCalled();
	});
	
	xtest('onInputSelect is triggered with NumpadEnter key', () => {
		render(<FileInputWithTheme />);
		const searchFile: HTMLElement = screen.getByRole('textbox');
		expect(searchFile).toBeDefined();
		// userEvent.type(searchFile, 'testagain{numpadenter}');
		userEvent.type(searchFile, 'testagain');
		keyboard('{NumpadEnter}');
		expect(mockonInputSelect).toHaveBeenCalled();
	});

	xtest('should trigger onItemSelect when pressed Enter on file list item', () => {
		render(<FileInputWithTheme />);
		const searchFile: HTMLElement = screen.getByRole('textbox');
		userEvent.click(searchFile);
		expect(searchFile).toHaveFocus();
		const recentList = screen.queryAllByRole('listitem');
		expect(recentList).toBeDefined();
		keyboard('{ArrowDown}');
		keyboard('{ArrowDown}');
		keyboard('{Enter}');
		// userEvent.type(searchFile, '{enter}');
		expect(mockonItemSelect).toHaveBeenCalled();
	});

	// no highliht (-1) when there is an empty string

	test('should highlight other list file number when pressed Arrow Up/Down', () => {
		window.HTMLElement.prototype.scrollIntoView = function() {};
		render(<FileInputWithTheme />);
		const searchFile: HTMLElement = screen.getByRole('textbox');
		expect(searchFile).toBeDefined();
		userEvent.click(searchFile);
		expect(searchFile).toHaveFocus();
		const recentList = screen.queryAllByRole('listitem');
		expect(recentList[0]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
		expect(recentList[1]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
		keyboard('{ArrowDown}');
		expect(recentList[0]).toHaveStyle('background-color: var(--epods--color-bg-active)');
		expect(recentList[1]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
		expect(searchFile.getAttribute('value')).toBe(recentList[0].getAttribute('data-item'));
		keyboard('{ArrowDown}');
		expect(recentList[0]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
		expect(recentList[1]).toHaveStyle('background-color: var(--epods--color-bg-active)');
		expect(searchFile.getAttribute('value')).toBe(recentList[1].getAttribute('data-item'));
		keyboard('{ArrowUp}');
		expect(recentList[0]).toHaveStyle('background-color: var(--epods--color-bg-active)');
		expect(recentList[1]).not.toHaveStyle('background-color: var(--epods--color-bg-active)');
		expect(searchFile.getAttribute('value')).toBe(recentList[0].getAttribute('data-item'));
	});
	
	test('should highlight last list item when pressed ArrowUp after render', () => {
		window.HTMLElement.prototype.scrollIntoView = function() {};
		render(<FileInputWithTheme />);
		const searchFile: HTMLElement = screen.getByRole('textbox');
		expect(searchFile).toBeDefined();
		userEvent.click(searchFile);		
		const recentList = screen.queryAllByRole('listitem');
		keyboard('{ArrowUp}');
		expect(searchFile.getAttribute('value')).toBe(recentList[recentList.length-1].getAttribute('data-item'));
	});

	// highlight is done when there is a match and an input value 

	test('should close list item when click outside', () => {
		window.HTMLElement.prototype.scrollIntoView = function() {};
		render(<FileInputWithTheme />);
		const searchFile: HTMLElement = screen.getByRole('textbox');
		expect(searchFile).toBeDefined();
		userEvent.click(searchFile);		
		expect(screen.getByTestId('epo-fileinput-recent-list').textContent).toBe(dossiers.join(''));
		userEvent.click(screen.getByTestId('epo-file-number-input'));
		expect(screen.queryAllByRole('listitem').length).toBe(0);
	});

	// Tab should close list? and unfocus input
	
	test('tooltip is rendered on hover', async () => {
		// const { container } = render(<FileInputWithTheme />);
		// const button = container.querySelector("button[aria-label='Enter number']");
		render(<FileInputWithTheme />);
		const button = screen.getByRole('button');
		expect(button).toBeInTheDocument();
		if (button) {
			fireEvent.mouseOver(button);
		}
		await new Promise(r => setTimeout(r, 500));
		expect(screen.getByRole('tooltip')).toBeInTheDocument();
	});
	
	xtest('should have focus on input when rendered and show list', () => {
		render(<FileInputWithTheme />);
		// expect(screen.getByRole('textbox')).toHaveFocus();
		// expect(screen.getByLabelText('Enter number')).toHaveFocus();
		expect(screen.getByLabelText('Open')).toHaveFocus(); // The button?
		// expect(screen.queryAllByRole('listitem').length).toBeGreaterThan(0);
	});
});

describe('File Input styles', () => {
	const dossiers = ['EP15168899', 'EP06804383', 'EP20177698', '133166451', 'EP16188638', '15168899'];
	const mockonItemSelect = jest.fn((item) => {(item + ' was selected by selecting an item')});
	const mockonInputSelect = jest.fn((item) => {(item + ' was selected from input')});
	const mockonButtonClick = jest.fn((item) => {(item + ' was selected by clicking on action button')});
	
	afterEach(() => {
		jest.clearAllMocks();
		cleanup();
	});
	expect.extend(toHaveNoViolations);

	// w context menu button
	const FileNumberInputWithContextMenu = ({ ...args }: FileNumberInputProps) => {
		const [result, setResult] = React.useState('');
		const [dValue, setdValue] = React.useState('');
	
		const menuItems = [
			{ label: 'Open in new tab', iconBefore: 'open_in_new', onItemSelect: () => console.log('open in new selected') },
			{ label: 'Open in:', iconBefore: 'apps', disabled: true },
			{ label: 'Ansera', href: '//www.example.com/ansera' },
			{ label: 'DFR', iconAfter: 'launch', href: '//www.example.com/dfr', onItemSelect: () => console.log('DFR selected') },
		];
	
		return <div className="p-m">
			<FileNumberInput {...args} 
				dossiers={dossiers}
				enableContextMenu
				contextMenuItems={menuItems}
				onItemSelect = {mockonItemSelect}
				onInputSelect={mockonInputSelect}
				onButtonClick={mockonButtonClick}
			/>
			<div>
				{result ? <p className='ml-m'>{result}</p>: null}
			</div>
		</div>
	};
	const FileNumberContext = wrappedWithTheme(<FileNumberInputWithContextMenu dossiers={dossiers} />);
	
	test('should match snapshot with contextmenu', () => {
		const { getByTestId } = render(<FileNumberContext />);
		expect( getByTestId('epo-file-number-input') ).toMatchSnapshot();
	});

	// listPlacement
	const FileNumbInputListPlacement = ({ ...args }: FileNumberInputProps) => {
		const [result, setResult] = React.useState('');
		return <div className="p-m d-flex align-items-center">
			<FileNumberInput {...args}
				autoFocus
				inputPlaceholder='No placeholder'
				actionButtonTooltip="Button"
				arialLabel = 'Number input'
				isErrorRightAligned = {true}
				onItemSelect = {mockonItemSelect}
				onInputSelect={mockonInputSelect}
				onButtonClick={mockonButtonClick}
			/>
			<div>
				{result ? <p className='ml-m'>{result}</p>: null}
			</div>
		</div>
	}
	const FNIListauto = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement='auto' />);
	const FNIListbottom = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement='bottom' />);
	const FNIListbottomLeft = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement='bottomLeft' />);
	const FNIListbottomRight = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement='bottomRight' />);
	const FNIListleft = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement='left' />);
	const FNIListleftTop= wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement='leftTop' />);
	const FNIListleftBottom= wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement='leftBottom' />);
	const FNIListright = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement='right' />);
	const FNIListrightTop = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement='rightTop' />);
	const FNIListrightBottom = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement='rightBottom' />);
	const FNIListtop = wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement='top' />);
	const FNIListtopLeft= wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement='topLeft' />);
	const FNIListtopRight= wrappedWithTheme(<FileNumbInputListPlacement dossiers={dossiers} listPlacement='topRight' />);

	test('should match snapshot with auto listPlacement', () => {
		const { getByTestId } = render(<FNIListauto />);
		expect( getByTestId('epo-file-number-input') ).toMatchSnapshot();
	});

	// error state
	const FileNumbInputError = ({ ...args }: FileNumberInputProps) => {
		const [result, setResult] = React.useState('');
		return <div className="p-m d-flex align-items-center">
			<FileNumberInput {...args}
				inputPlaceholder='Enter number'
				dossiers={dossiers}
				errorMessage='There are no results for [EP123456789]. Please check your entry. We need so long message because we test the case whne the error message has more than 3 lines.'
			/>
			<div>
				{result ? <p className='ml-m'>{result}</p>: null}
			</div>
		</div>
	}
	const FileNumberInputWithError = wrappedWithTheme(<FileNumbInputError dossiers={dossiers}/>);

	test('should match snapshot with error state', () => {
		const { getByTestId } = render(<FileNumberInputWithError />);
		expect( getByTestId('epo-file-number-input') ).toMatchSnapshot();
	});

	test('should hide error message when typing input', () => {		
		const {container} = render(<FileNumberInputWithError />);
		expect(screen.getByTestId('FeedbackErrorIcon')).toBeInTheDocument();
		const searchFile: HTMLElement = screen.getByLabelText('Enter number');
		expect(searchFile).toBeDefined();
		userEvent.type(searchFile, 'testquery{enter}');
		expect(container.querySelector('[data-testId="FeedbackErrorIcon"]')).not.toBeInTheDocument();
	});

	// size min; compact; default
});
