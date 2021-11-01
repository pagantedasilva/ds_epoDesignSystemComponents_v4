import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { StatefulPopover, Popover, TestPopover } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Button } from '../../Button';
import { Input } from '../../Input';

describe('Popover component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<TestPopover />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const DPComponent = wrappedWithTheme(
			<StatefulPopover content="Popovers display short messages.">
				<Button theme="tertiary">Popover stateful example</Button>
			</StatefulPopover>,
		);
		render(<DPComponent />);

		expect(screen.getByText('Popover stateful example')).toBeInTheDocument();
	});

	test('displays the content message', async () => {
		const DPComponent = wrappedWithTheme(
			<StatefulPopover content="Popovers display short messages.">
				<Button theme="tertiary">Popover stateful example</Button>
			</StatefulPopover>,
		);
		render(<DPComponent />);

		await fireEvent.click(screen.getByText('Popover stateful example'));

		expect(screen.getByText('Popovers display short messages.')).toBeInTheDocument();
	});

	test('is closed when onClose event is called', async () => {
		const DPComponent = wrappedWithTheme(
			<StatefulPopover
				placement="right"
				dismissOnEsc={true}
				dismissOnClickOutside={true}
				content={({ close }) => (
					<div>
						<p>Popover message</p>
						<Button theme="tertiary" onClick={close}>
							Close
						</Button>
					</div>
				)}
			>
				<Button theme="tertiary">Stateful popover example</Button>
			</StatefulPopover>,
		);

		const { queryByText } = render(<DPComponent />);

		await fireEvent.click(screen.getByText('Stateful popover example'));

		expect(screen.getByText('Popover message')).toBeInTheDocument();
		await fireEvent.click(screen.getByText('Close'));

		expect(queryByText('Close')).toBeNull();
	});
});

describe('Stateless component', () => {
	test('is rendered', () => {
		const onClick = jest.fn();

		const DPComponent = wrappedWithTheme(
			<Popover
				isOpen
				placement="right"
				content={
					<div className="m-s">
						<p>
							Press <kbd>tab</kbd> key
						</p>
						<Input aria-label="first input"></Input>
						<br />
						<Button theme="tertiary" onClick={onClick}>
							Close
						</Button>
					</div>
				}
			>
				<span role="button">Stateless popover stateful example</span>
			</Popover>,
		);
		render(<DPComponent />);

		expect(screen.getByText('Stateless popover stateful example')).toBeInTheDocument();
		expect(screen.getByText('Close')).toBeInTheDocument();
	});
});
