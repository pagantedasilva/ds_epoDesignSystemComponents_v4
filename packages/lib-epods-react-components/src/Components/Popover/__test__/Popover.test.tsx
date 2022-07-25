import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { StatefulPopover, Popover } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Button } from '../../Button';
import { Input } from '../../Input';

describe('Popover component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<StatefulPopover content="Popovers display short messages.">
			<Button theme="tertiary">Popover stateful example</Button>
		</StatefulPopover>,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		render(<DPComponentDefault />);

		expect(screen.getByText('Popover stateful example')).toBeInTheDocument();
	});

	test('displays the content message', async () => {
		render(<DPComponentDefault />);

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


describe('Stateless component with anchorProps', () => {
	test('is rendered', () => {
		const onClick = jest.fn();

		const DPComponent = wrappedWithTheme(
			<Popover
				isOpen
				placement="right"
				anchorProps="test"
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

describe('Stateless component with anchorProps 2', () => {
	test('is rendered', () => {

		const myRef = React.useRef(null);

		const DPComponent = wrappedWithTheme(
			<Popover content={() => (
				<div className="m-s">
					<p>Bla bla bla</p>
				</div>
			)} isOpen={false} showArrow={true} anchorProps="test" overrides={{
				Inner: {
					style: {
						backgroundColor: 'white',
						color: '#222',
					},
				},
				Arrow: {
					style: {
						backgroundColor: 'white',
					},
				},
			}} ref={myRef} className="testClass">
				<h1>Test</h1>
			</Popover >,
		);
		render(<DPComponent />);

	});
});