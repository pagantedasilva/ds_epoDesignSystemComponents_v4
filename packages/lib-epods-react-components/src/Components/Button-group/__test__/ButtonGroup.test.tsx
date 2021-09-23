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
				<Button iconBefore="mode_edit">Primary</Button>
				<Button iconAfter="mode_edit">Primary</Button>
				<Button iconBefore="mode_edit"></Button>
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
		const { container } = render(<ButtonGroupWithTheme />);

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

	test('is rendered with radio buttons', () => {
		const ButtonGroupWithTheme = wrappedWithTheme(<Radio data-testid="epo-buttongroup-radio">Radio</Radio>);
		const { getByTestId } = render(<ButtonGroupWithTheme />);
		expect(getByTestId('epo-buttongroup-radio')).toMatchSnapshot();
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
