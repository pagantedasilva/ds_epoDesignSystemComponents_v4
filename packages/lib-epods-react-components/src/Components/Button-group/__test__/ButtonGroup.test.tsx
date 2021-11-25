import React from 'react';
import { fireEvent, getByText, render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ButtonGroup, TestButtonGroup } from '..';
import { Dropdown, Disabled, Tooltips, Radio, Checkbox } from '../storybook/ButtonGroup.stories';
import { Button } from '../../Button';

// TODO review v3, check after the merges, the arrow tooltip, dropdown-bbutton, button...

describe('Button-group component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<TestButtonGroup />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	xtest('is rendered with buttons and icons', () => {
		const IconWithTheme = wrappedWithTheme(
			<ButtonGroup data-testid="epo-buttongroup" id="id-group" aria-label="asdf" className="mr-xs">
{/* // TODO: review v3.0 which one? */}
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button iconBefore="edit"></Button>
{/* // TODO: review v3.0 which one? */}
				<Button shape="first">Primary</Button>
				<Button iconBefore="mode_edit">Primary</Button>
				<Button iconAfter="mode_edit">Primary</Button>
				<Button iconBefore="mode_edit"></Button>
				<Button>Primary</Button>
				<Button>Primary</Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>,
		);
		const { getByTestId } = render(<IconWithTheme />);
		expect(getByTestId('epo-buttongroup')).toMatchSnapshot();
	});

	xtest('is rendered with disabled state', () => {
		const ButtonGroupWithTheme = wrappedWithTheme(
			<Disabled data-testid="epo-buttongroup-disabled">Disabled</Disabled>,
		);
		const { getByTestId } = render(<ButtonGroupWithTheme />);
		expect(getByTestId('epo-buttongroup-disabled')).toMatchSnapshot();
	});

	xtest('is rendered with tooltip', () => {
		const ButtonGroupWithTheme = wrappedWithTheme(
			<Tooltips data-testid="epo-buttongroup-tooltip">Tooltips</Tooltips>,
		);
		const { container } = render(<ButtonGroupWithTheme />);

// TODO: review v3.0 which one?
		expect(container.querySelector('[shape="first"]')).toBeInTheDocument();
		expect(container.querySelector('[shape="last"]')).toBeInTheDocument();

		fireEvent.focus(screen.getByText('library_books'));
		expect(screen.getByText('Tooltip for left button')).toBeInTheDocument();

		fireEvent.focus(screen.getByText('collections'));
		expect(screen.getByText('Tooltip for right button')).toBeInTheDocument();
// TODO: review v3.0 which one?
		expect(container.querySelector('.icon-library_books')).toBeInTheDocument();
		expect(container.querySelector('.icon-library')).not.toBeInTheDocument();
		expect(container.querySelector('.icon-collections_bookmark')).toBeInTheDocument();
		expect(container.querySelector('.icon-collectible')).not.toBeInTheDocument();
		expect(screen.getByLabelText('button group')).toBeInTheDocument();
		expect(screen.getByLabelText('button group')).toHaveAttribute('theme', 'toggle');

		expect(container.querySelector('#bui-1__anchor')).toHaveAttribute('aria-expanded', 'false');
		expect(container.querySelector('#bui-2__anchor')).toHaveAttribute('aria-expanded', 'false');
		fireEvent.focus(screen.getByLabelText('button group').getElementsByClassName('icon-library_books')[0]);
		fireEvent.focus(screen.getByLabelText('button group').getElementsByClassName('icon-collections_bookmark')[0]);
		expect(container.querySelector('#bui-1__anchor')).toHaveAttribute('aria-expanded', 'true');
		expect(container.querySelector('#bui-2__anchor')).toHaveAttribute('aria-expanded', 'true');
	});

	xtest('is rendered with radio buttons', () => {
		const ButtonGroupWithTheme = wrappedWithTheme(<Radio data-testid="epo-buttongroup-radio">Radio</Radio>);
		const { getByTestId } = render(<ButtonGroupWithTheme />);
		expect(getByTestId('epo-buttongroup-radio')).toMatchSnapshot();
	});

	// TODO: Enable the test after Manu's changes
	xtest('is rendered with checkbox buttons', () => {
		//TODO We don't have checkboxes inside button groups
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

	xtest('is rendered with dropdown buttons', () => {
		const ButtonGroupWithTheme = wrappedWithTheme(
			<Dropdown data-testid="epo-buttongroup-dropdown">Select</Dropdown>,
		);
		render(<ButtonGroupWithTheme />);
		const nodesText = screen.queryAllByText('Select');

		// TODO: review v3.0 which one?
		expect(getByText(nodesText[0], 'Select')).toHaveAttribute('aria-expanded', 'false');
		expect(getByText(nodesText[0], 'Select')).toBeInTheDocument();
		fireEvent.click(getByText(nodesText[0], 'Select'));
		expect(screen.getByRole('listbox')).toBeInTheDocument();
		expect(screen.getByText('Item One')).toBeInTheDocument();
		expect(screen.getByText('Item Two')).toBeInTheDocument();
		expect(screen.getByText('Item Three')).toBeInTheDocument();
		expect(screen.getByText('Item Four')).toBeInTheDocument();
		expect(getByText(nodesText[0], 'Select')).toHaveAttribute('aria-expanded', 'true');
		const nodesText = screen.queryAllByText('Primary');
		// TODO: review v3.0 which one?
		expect(getByText(nodesText[2], 'Primary')).toHaveAttribute('aria-expanded', 'false');
		expect(getByText(nodesText[2], 'Primary')).toBeInTheDocument();
		fireEvent.click(getByText(nodesText[2], 'Primary'));
		expect(screen.getByRole('listbox')).toBeInTheDocument();
		expect(screen.getByText('deploy')).toBeInTheDocument();
		expect(screen.getByText('scale')).toBeInTheDocument();
		expect(screen.getByText('abort')).toBeInTheDocument();
		expect(getByText(nodesText[2], 'Primary')).toHaveAttribute('aria-expanded', 'true');
	});
});
