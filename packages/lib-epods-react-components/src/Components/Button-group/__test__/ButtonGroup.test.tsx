import React from 'react';
import { fireEvent, getByText, render, screen } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ButtonGroup } from '..';
import { Dropdown, Disabled, Tooltips, Radio, Checkbox } from '../storybook/ButtonGroup.stories';
import { Button } from '../../Button';

describe('Button-group component', () => {
	test('is rendered with buttons and icons', () => {
		const IconWithTheme = wrappedWithTheme(
			<ButtonGroup data-testid="epo-buttongroup" id="id-group" aria-label="asdf" className="mr-xs">
				<Button shape="first">Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button iconBefore="edit"></Button>
				<Button>Primary</Button>
				<Button>Primary</Button>
				<Button disabled>Primary</Button>
				<Button shape="last">Primary</Button>
			</ButtonGroup>,
		);
		const { getByTestId } = render(<IconWithTheme />);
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
		render(<ButtonGroupWithTheme />);

		expect(screen.getByText('format_align_left')).toBeInTheDocument();
		expect(screen.getByText('format_align_center')).toBeInTheDocument();
		expect(screen.getByText('format_align_right')).toBeInTheDocument();

		fireEvent.focus(screen.getByText('format_align_left'));
		expect(screen.getByText('Align Left')).toBeInTheDocument();

		fireEvent.focus(screen.getByText('format_align_center'));
		expect(screen.getByText('Align Center')).toBeInTheDocument();

		fireEvent.focus(screen.getByText('format_align_right'));
		expect(screen.getByText('Align Right')).toBeInTheDocument();
	});

	test('is rendered with radio buttons', () => {
		const ButtonGroupWithTheme = wrappedWithTheme(<Radio data-testid="epo-buttongroup-radio">Radio</Radio>);
		const { getByTestId } = render(<ButtonGroupWithTheme />);
		expect(getByTestId('epo-buttongroup-radio')).toMatchSnapshot();
	});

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

	test('is rendered with dropdown buttons', () => {
		const ButtonGroupWithTheme = wrappedWithTheme(
			<Dropdown data-testid="epo-buttongroup-dropdown">Primary</Dropdown>,
		);
		render(<ButtonGroupWithTheme />);
		const nodesText = screen.queryAllByText('Primary');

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
