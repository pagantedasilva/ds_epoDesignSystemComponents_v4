import React from 'react';
import { fireEvent, getByText, render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ButtonGroup } from '..';
import { Dropdown, Disabled, Tooltips, Radio, Checkbox } from '../storybook/base/ButtonGroup.test.stories';
import { Button } from '../../Button';

describe('Button-group component', () => {
	const ButtonGroupThemeDefault = wrappedWithTheme(
		<ButtonGroup data-testid="epo-buttongroup" id="id-group" aria-label="asdf" className="mr-xs">
			<Button>Primary</Button>
			<Button iconBefore="edit">Primary</Button>
			<Button iconAfter="edit">Primary</Button>
			<Button aria-label="edit" iconBefore="edit"></Button>
			<Button>Primary</Button>
			<Button>Primary</Button>
			<Button disabled>Primary</Button>
			<Button>Primary</Button>
		</ButtonGroup>,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<ButtonGroupThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered with buttons and icons', () => {
		const { getByTestId } = render(<ButtonGroupThemeDefault />);
		expect(getByTestId('epo-buttongroup')).toMatchSnapshot();
	});

	test('is rendered with disabled state', () => {
		const ButtonGroupWithTheme = wrappedWithTheme(
			<Disabled data-testid="epo-buttongroup-disabled">Disabled</Disabled>,
		);
		const { getByTestId } = render(<ButtonGroupWithTheme />);
		expect(getByTestId('epo-buttongroup-disabled')).toMatchSnapshot();
	});

	test('is rendered with tooltip', () => {
		const ButtonGroupWithTheme = wrappedWithTheme(
			<Tooltips data-testid="epo-buttongroup-tooltip">Tooltips</Tooltips>,
		);
		const { container } = render(<ButtonGroupWithTheme />);

		expect(container.querySelector('[shape="first"]')).toBeInTheDocument();
		expect(container.querySelector('[shape="last"]')).toBeInTheDocument();

		fireEvent.focus(screen.getByLabelText('button group').getElementsByClassName('icon-library_books')[0]);
		expect(container.querySelector('#bui1__anchor')).toBeInTheDocument();

		fireEvent.focus(screen.getByLabelText('button group').getElementsByClassName('icon-collections_bookmark')[0]);
		expect(container.querySelector('#bui2__anchor')).toBeInTheDocument();
		expect(container.querySelector('.icon-library_books')).toBeInTheDocument();
		expect(container.querySelector('.icon-library')).not.toBeInTheDocument();
		expect(container.querySelector('.icon-collections_bookmark')).toBeInTheDocument();
		expect(container.querySelector('.icon-collectible')).not.toBeInTheDocument();
		expect(screen.getByLabelText('button group')).toBeInTheDocument();
		expect(screen.getByLabelText('button group')).toHaveAttribute('theme', 'toggle');
	});

	test('is rendered with radio buttons', () => {
		const ButtonGroupWithTheme = wrappedWithTheme(<Radio data-testid="epo-buttongroup-radio">Radio</Radio>);
		const { getByTestId } = render(<ButtonGroupWithTheme />);
		expect(getByTestId('epo-buttongroup-radio')).toMatchSnapshot();
	});

	xtest('move with arrows', () => {
		//FIXME
		// THIS TEST IS NOT CORRECT
		const ButtonGroupWithTheme = wrappedWithTheme(
			<Tooltips data-testid="epo-buttongroup-tooltip">Tooltips</Tooltips>,
		);
		const { container } = render(<ButtonGroupWithTheme />);
		fireEvent.focus(screen.getByLabelText('button group').getElementsByClassName('icon-library_books')[0]);
		expect(container.querySelector('.btn01')).toHaveAttribute('aria-expanded', 'false');
		fireEvent.keyDown(container, {
			key: "ArrowRight",
			code: "ArrowRight",
			keyCode: 39,
			charCode: 39
		})
		expect(container.querySelector('.btn01')).toHaveAttribute('aria-expanded', 'false');
	});

	test('is rendered with checkbox buttons', () => {
		const ButtonGroupWithTheme = wrappedWithTheme(
			<Checkbox data-testid="epo-buttongroup-checkbox">Checkbox</Checkbox>,
		);
		render(<ButtonGroupWithTheme />);
		const nodes = screen.queryAllByText('Checkbox');

		expect(getByText(nodes[0], 'Checkbox')).toHaveAttribute('aria-checked', 'true');
		expect(getByText(nodes[1], 'Checkbox')).toHaveAttribute('aria-checked', 'false');
		expect(getByText(nodes[2], 'Checkbox')).toHaveAttribute('aria-checked', 'false');
		expect(getByText(nodes[nodes.length - 2], 'Checkbox')).toHaveAttribute('aria-checked', 'false');
		expect(getByText(nodes[nodes.length - 1], 'Checkbox')).toHaveAttribute('aria-checked', 'false');
		fireEvent.click(getByText(nodes[2], 'Checkbox'));
		fireEvent.click(getByText(nodes[nodes.length - 2], 'Checkbox'));
		expect(getByText(nodes[0], 'Checkbox')).toHaveAttribute('aria-checked', 'true');
		expect(getByText(nodes[1], 'Checkbox')).toHaveAttribute('aria-checked', 'false');
		expect(getByText(nodes[2], 'Checkbox')).toHaveAttribute('aria-checked', 'true');
		expect(getByText(nodes[nodes.length - 2], 'Checkbox')).toHaveAttribute('aria-checked', 'false');
		expect(getByText(nodes[nodes.length - 1], 'Checkbox')).toHaveAttribute('aria-checked', 'false');
		fireEvent.click(getByText(nodes[0], 'Checkbox'));
		fireEvent.click(getByText(nodes[1], 'Checkbox'));
		fireEvent.click(getByText(nodes[nodes.length - 1], 'Checkbox'));
		expect(getByText(nodes[0], 'Checkbox')).toHaveAttribute('aria-checked', 'false');
		expect(getByText(nodes[1], 'Checkbox')).toHaveAttribute('aria-checked', 'true');
		expect(getByText(nodes[2], 'Checkbox')).toHaveAttribute('aria-checked', 'true');
		expect(getByText(nodes[nodes.length - 2], 'Checkbox')).toHaveAttribute('aria-checked', 'false');
		expect(getByText(nodes[nodes.length - 1], 'Checkbox')).toHaveAttribute('aria-checked', 'true');
	});

	test('is rendered with dropdown buttons', () => {
		const ButtonGroupWithTheme = wrappedWithTheme(
			<Dropdown data-testid="epo-buttongroup-dropdown">Select</Dropdown>,
		);
		render(<ButtonGroupWithTheme />);
		const nodesText = screen.queryAllByText('Select');

		expect(getByText(nodesText[0], 'Select')).toHaveAttribute('aria-expanded', 'false');
		expect(getByText(nodesText[0], 'Select')).toBeInTheDocument();
		fireEvent.click(getByText(nodesText[0], 'Select'));
		expect(screen.getByRole('listbox')).toBeInTheDocument();
		expect(screen.getByText('Item One')).toBeInTheDocument();
		expect(screen.getByText('Item Two')).toBeInTheDocument();
		expect(screen.getByText('Item Three')).toBeInTheDocument();
		expect(screen.getByText('Item Four')).toBeInTheDocument();
		expect(getByText(nodesText[0], 'Select')).toHaveAttribute('aria-expanded', 'true');
	});

	//test keys arroww left/right/tab and focus goes to another child
});
