import { cleanup, fireEvent, getByText, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { ButtonGroup } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Button } from '../../Button';
import { Checkbox, Disabled, Dropdown, Radio, Tooltips } from '../storybook/base/ButtonGroup.test.stories';

const user = userEvent.setup();

describe('Button-group component', () => {
	const ButtonGroupThemeDefault = wrappedWithTheme(
		<ButtonGroup data-testid="epo-buttonGroup" id="id-group" aria-label="asdf" className="mr-xs">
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

	test('has no a11y errors', async () => {
		const { container } = render(<ButtonGroupThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered with buttons and icons', () => {
		const { getByTestId } = render(<ButtonGroupThemeDefault />);
		expect(getByTestId('epo-buttonGroup')).toMatchSnapshot();
	});

	test('is rendered with disabled state', () => {
		const ButtonGroupWithDisabledTheme = wrappedWithTheme(
			<Disabled data-testid="epo-buttonGroup-disabled">Disabled</Disabled>,
		);
		const { getByTestId } = render(<ButtonGroupWithDisabledTheme />);
		expect(getByTestId('epo-buttonGroup-disabled')).toMatchSnapshot();
	});

	test('is rendered with tooltip', () => {
		const ButtonGroupWithTheme = wrappedWithTheme(
			<Tooltips data-testid="epo-buttonGroup-tooltip">Tooltips</Tooltips>,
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
		const ButtonGroupWithRadio = wrappedWithTheme(<Radio data-testid="epo-buttonGroup-radio">Radio</Radio>);
		const { getByTestId } = render(<ButtonGroupWithRadio />);
		expect(getByTestId('epo-buttonGroup-radio')).toMatchSnapshot();
	});

	test('is rendered with checkbox buttons', () => {
		const ButtonGroupWithTheme = wrappedWithTheme(
			<Checkbox data-testid="epo-buttonGroup-checkbox">Checkbox</Checkbox>,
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
			<Dropdown data-testid="epo-buttonGroup-dropdown">Select</Dropdown>,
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

	test('should change focus to next button when pressed arrow right', async () => {
		const { getByTestId } = render(<ButtonGroupThemeDefault />);
		const buttons = getByTestId('epo-buttonGroup').querySelectorAll('button');
		buttons[0].focus();
		expect(buttons[0]).toHaveFocus();
		await user.keyboard('[ArrowRight]');
		expect(buttons[1]).toHaveFocus();
	});

	test('should change focus to previous button when have focus on second button and pressed arrow left', async () => {
		const { getByTestId } = render(<ButtonGroupThemeDefault />);
		const buttons = getByTestId('epo-buttonGroup').querySelectorAll('button');
		buttons[1].focus();
		expect(buttons[1]).toHaveFocus();
		await user.keyboard('[ArrowLeft]');
		expect(buttons[0]).toHaveFocus();
	});

	test('should change focus to last button when have focus on first button and pressed arrow left', async () => {
		const { getByTestId } = render(<ButtonGroupThemeDefault />);
		const buttons = getByTestId('epo-buttonGroup').querySelectorAll('button');
		buttons[0].focus();
		expect(buttons[0]).toHaveFocus();
		await user.keyboard('[ArrowLeft]');
		expect(buttons[buttons.length - 1]).toHaveFocus();
	});

	test('should change focus to previous button when focus is on second button and pressed arrow up', async () => {
		const { getByTestId } = render(<ButtonGroupThemeDefault />);
		const buttons = getByTestId('epo-buttonGroup').querySelectorAll('button');
		buttons[1].focus();
		expect(buttons[1]).toHaveFocus();
		await user.keyboard('[ArrowUp]');
		expect(buttons[0]).toHaveFocus();
	});

	test('should change focus to last button when focus is on first button and pressed arrow up', async () => {
		const { getByTestId } = render(<ButtonGroupThemeDefault />);
		const buttons = getByTestId('epo-buttonGroup').querySelectorAll('button');
		buttons[0].focus();
		expect(buttons[0]).toHaveFocus();
		await user.keyboard('[ArrowUp]');
		expect(buttons[buttons.length - 1]).toHaveFocus();
	});

	test('should change focus to next button when pressed arrow down', async () => {
		const { getByTestId } = render(<ButtonGroupThemeDefault />);
		const buttons = getByTestId('epo-buttonGroup').querySelectorAll('button');
		buttons[0].focus();
		expect(buttons[0]).toHaveFocus();
		await user.keyboard('[ArrowDown]');
		expect(buttons[1]).toHaveFocus();
	});

	test('should change focus to last button when pressed Tab key', async () => {
		const ButtonGroupThemeDefaultKS = wrappedWithTheme(
			<ButtonGroup
				data-testid="epo-buttonGroup"
				id="id-group"
				aria-label="asdf"
				className="mr-xs"
				disableKeyboardSupport
			>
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
		const { getByTestId } = render(<ButtonGroupThemeDefaultKS />);
		const buttons = getByTestId('epo-buttonGroup').querySelectorAll('button');
		const INITIAL_FOCUS = 2;
		buttons[INITIAL_FOCUS].focus();
		expect(buttons[INITIAL_FOCUS]).toHaveFocus();
		await user.keyboard('{Tab}');
		expect(buttons[INITIAL_FOCUS + 1]).toHaveFocus();
	});

	test('should change focus to first button when pressed Shift+Tab keys', async () => {
		const ButtonGroupThemeDefaultKS = wrappedWithTheme(
			<ButtonGroup
				data-testid="epo-buttonGroup"
				id="id-group"
				aria-label="asdf"
				className="mr-xs"
				disableKeyboardSupport
			>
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
		const { getByTestId } = render(<ButtonGroupThemeDefaultKS />);
		const INITIAL_FOCUS = 2;
		const buttons = getByTestId('epo-buttonGroup').querySelectorAll('button');
		buttons[INITIAL_FOCUS].focus();
		expect(buttons[INITIAL_FOCUS]).toHaveFocus();
		await user.keyboard('{Shift>}{Tab}{/Shift}');
		expect(buttons[INITIAL_FOCUS - 1]).toHaveFocus();
	});
});

// describe('Button-group with stateful variant', () => {
// 	afterEach(cleanup);
// 	expect.extend(toHaveNoViolations);

// 	const ButtonGroupStateful = wrappedWithTheme(
// 		<StatefulButtonGroup mode={'checkbox'} initialState={{ selected: 1 }} data-testid="epo-buttonGroup">
// 			<Button>Label 1</Button>
// 			<Button>Label 2</Button>
// 			<Button>Label 3</Button>
// 		</StatefulButtonGroup>,
// 	);
// 	test('should render with stateful variant', () => {
// 		const { getByTestId } = render(<ButtonGroupStateful />);
// 		expect(getByTestId('epo-buttonGroup')).toMatchSnapshot();
// 	});

// 	test('should have shape default and border radius on first and last buttons', () => {
// 		const { container } = render(<ButtonGroupStateful />);
// 		const buttons = container.querySelectorAll('button');
// 		//first button
// 		expect(buttons[0]).toHaveAttribute('shape', 'default');
// 		expect(buttons[0]).toHaveStyle('border-bottom-left-radius: var(--epods--border-radius)');
// 		expect(buttons[0]).toHaveStyle('border-top-left-radius: var(--epods--border-radius)');
// 		//last button
// 		expect(buttons[buttons.length - 1]).toHaveAttribute('shape', 'default');
// 		expect(buttons[buttons.length - 1]).toHaveStyle('border-bottom-right-radius: var(--epods--border-radius)');
// 		expect(buttons[buttons.length - 1]).toHaveStyle('border-top-right-radius: var(--epods--border-radius)');
// 	});
// });

describe('Button-group styles and layouts', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('should render with vertical layout', () => {
		const ButtonGroupVertical = wrappedWithTheme(
			<ButtonGroup orientation="vertical" data-testid="button-group-vertical">
				<Button aria-hidden="true" iconBefore="apps"></Button>
				<Button aria-hidden="true" iconBefore="pin"></Button>
				<Button aria-hidden="true" iconBefore="mode_edit"></Button>
			</ButtonGroup>,
		);
		const { getByTestId } = render(<ButtonGroupVertical />);
		expect(getByTestId('button-group-vertical')).toHaveAttribute('orientation', 'vertical');
	});

	// ----------- SIZES
	test('is rendered with mini size', () => {
		const ButtonGroupMini = wrappedWithTheme(
			<ButtonGroup size="mini" aria-label="mini" data-testid="buttonGroup-mini">
				<Button>Button</Button>
				<Button iconBefore="mode_edit">Button</Button>
				<Button iconAfter="mode_edit">Button</Button>
				<Button aria-hidden="true" iconBefore="mode_edit"></Button>
			</ButtonGroup>,
		);
		const { getByTestId } = render(<ButtonGroupMini />);
		expect(getByTestId('buttonGroup-mini')).toMatchSnapshot();
	});

	test('is rendered with compact size', () => {
		const ButtonGroupCompact = wrappedWithTheme(
			<ButtonGroup aria-label="compact" size="compact" data-testid="buttonGroup-compact">
				<Button>Button</Button>
				<Button iconBefore="mode_edit">Button</Button>
				<Button iconAfter="mode_edit">Button</Button>
			</ButtonGroup>,
		);
		const { getByTestId } = render(<ButtonGroupCompact />);
		expect(getByTestId('buttonGroup-compact')).toMatchSnapshot();
	});

	// ----------- THEMES
	const ButtonGroupThemeDefault = wrappedWithTheme(
		<ButtonGroup data-testid="epo-buttonGroup" id="id-group">
			<Button>Primary</Button>
			<Button iconBefore="edit">Primary</Button>
			<Button iconAfter="edit">Primary</Button>
			<Button aria-label="edit" iconBefore="edit"></Button>
			<Button disabled>Primary</Button>
			<Button>Primary</Button>
		</ButtonGroup>,
	);
	test('should render with shape default when no shape is provided', () => {
		const { container } = render(<ButtonGroupThemeDefault />);
		const buttons = container.querySelectorAll('button');
		expect(buttons[0]).toHaveAttribute('shape', 'default');
	});

	test('should have shape default and border radius on first and last buttons', () => {
		const { container } = render(<ButtonGroupThemeDefault />);
		const buttons = container.querySelectorAll('button');
		//first button
		expect(buttons[0]).toHaveAttribute('shape', 'default');
		expect(buttons[0]).toHaveStyle('border-bottom-left-radius: var(--epods--border-radius)');
		expect(buttons[0]).toHaveStyle('border-top-left-radius: var(--epods--border-radius)');
		//last button
		expect(buttons[buttons.length - 1]).toHaveAttribute('shape', 'default');
		expect(buttons[buttons.length - 1]).toHaveStyle('border-bottom-right-radius: var(--epods--border-radius)');
		expect(buttons[buttons.length - 1]).toHaveStyle('border-top-right-radius: var(--epods--border-radius)');
	});

	test('is rendered with primary theme', () => {
		const ButtonGroupPrimary = wrappedWithTheme(
			<ButtonGroup theme="primary" aria-label="primary" data-testid="buttonGroup-primary">
				<Button>Button</Button>
				<Button iconBefore="mode_edit">Button</Button>
				<Button iconAfter="mode_edit">Button</Button>
				<Button aria-hidden="true" iconBefore="mode_edit"></Button>
			</ButtonGroup>,
		);
		const { getByTestId } = render(<ButtonGroupPrimary />);
		expect(getByTestId('buttonGroup-primary')).toMatchSnapshot();
	});

	test('is rendered with secondary theme', () => {
		const ButtonGroupSecondary = wrappedWithTheme(
			<ButtonGroup aria-label="secondary" theme="secondary" data-testid="buttonGroup-secondary">
				<Button>Button</Button>
				<Button iconBefore="mode_edit">Button</Button>
				<Button iconAfter="mode_edit">Button</Button>
			</ButtonGroup>,
		);
		const { getByTestId } = render(<ButtonGroupSecondary />);
		expect(getByTestId('buttonGroup-secondary')).toMatchSnapshot();
	});

	test('is rendered with tertiary theme', () => {
		const ButtonGroupTertiary = wrappedWithTheme(
			<ButtonGroup aria-label="tertiary" theme="tertiary" data-testid="buttonGroup-tertiary">
				<Button>Button</Button>
				<Button iconBefore="mode_edit">Button</Button>
				<Button iconAfter="mode_edit">Button</Button>
			</ButtonGroup>,
		);
		const { getByTestId } = render(<ButtonGroupTertiary />);
		expect(getByTestId('buttonGroup-tertiary')).toMatchSnapshot();
	});

	test('is rendered with toggle theme', () => {
		const ButtonGroupTheme = wrappedWithTheme(
			<ButtonGroup aria-label="toggle" theme="toggle" data-testid="buttonGroup-toggle">
				<Button>Button</Button>
				<Button iconBefore="mode_edit">Button</Button>
				<Button iconAfter="mode_edit">Button</Button>
			</ButtonGroup>,
		);
		const { getByTestId } = render(<ButtonGroupTheme />);
		expect(getByTestId('buttonGroup-toggle')).toMatchSnapshot();
	});

	// ----------- SHAPES
	test('is rendered with square shape', () => {
		const ButtonGroupShape = wrappedWithTheme(
			<ButtonGroup data-testid="buttonGroup-shape" id="id-group" shape="square">
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button aria-label="edit" iconBefore="edit"></Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>,
		);
		const { getByTestId } = render(<ButtonGroupShape />);
		expect(getByTestId('buttonGroup-shape')).toMatchSnapshot();
	});

	test('is rendered with round shape', () => {
		const ButtonGroupShape = wrappedWithTheme(
			<ButtonGroup data-testid="buttonGroup-shape" id="id-group" shape="round">
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button aria-label="edit" iconBefore="edit"></Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>,
		);
		const { getByTestId } = render(<ButtonGroupShape />);
		expect(getByTestId('buttonGroup-shape')).toMatchSnapshot();
	});

	test('is rendered with pill shape', () => {
		const ButtonGroupShape = wrappedWithTheme(
			<ButtonGroup data-testid="buttonGroup-shape" id="id-group" shape="pill">
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button aria-label="edit" iconBefore="edit"></Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>,
		);
		const { getByTestId } = render(<ButtonGroupShape />);
		expect(getByTestId('buttonGroup-shape')).toMatchSnapshot();
	});

	// ----------- BEHAVIOUR
	test('is rendered with radio mode', () => {
		const ButtonGroupRadio = wrappedWithTheme(
			<ButtonGroup data-testid="buttonGroup-radio" id="id-group" mode="radio">
				<Button>Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button aria-label="edit" iconBefore="edit"></Button>
				<Button disabled>Primary</Button>
				<Button>Primary</Button>
			</ButtonGroup>,
		);
		const { getByTestId } = render(<ButtonGroupRadio />);
		expect(getByTestId('buttonGroup-radio')).toMatchSnapshot();
	});
});
