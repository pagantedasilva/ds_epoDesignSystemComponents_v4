import React, { useState } from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { StatefulPopover, Popover } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Button } from '../../Button';
import { Input } from '../../Input';
import { _UncontrolledPopover as UncontrolledPopover } from '../view'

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

		//const myRef = React.useRef(null);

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
			}} ref={undefined} className="testClass">
				<h1>Test</h1>
			</Popover >,
		);
		render(<DPComponent />);

	});
});


describe('Other Tests', () => {

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered 1', () => {
		const DPComponentDefault = wrappedWithTheme(
			<StatefulPopover content="Popovers display short messages." showArrow={false}>
				<Button theme="tertiary">Popover stateful example</Button>
			</StatefulPopover>,
		);
		const { container } = render(<DPComponentDefault />);
	});


	test('is rendered 2', () => {
		const DPComponentDefault = wrappedWithTheme(
			<StatefulPopover content="Popovers display short messages." anchorProps={true}>
				<Button theme="tertiary">Popover stateful example</Button>
			</StatefulPopover>,
		);
		const { container } = render(<DPComponentDefault />);
	});

	test('is rendered 3', () => {

		const props = {
			children: undefined,
			content: undefined,
			showArrow: false,
			overrides: true
		}

		const ref = { undefined }

		const DPComponentDefault = wrappedWithTheme(
			<UncontrolledPopover content={undefined} showArrow={false} overrides={true}>
			</UncontrolledPopover>
		);

		const { container } = render(<DPComponentDefault />);

	});

	test('is rendered 4', () => {

		const DPComponentDefault = wrappedWithTheme(
			<UncontrolledPopover content={undefined} showArrow={undefined} overrides={undefined}>
			</UncontrolledPopover>
		);

		const { container } = render(<DPComponentDefault />);

	});


	test('is rendered 5 - mouse enter and mouse leave', () => {

		const DPComponentDefault = wrappedWithTheme(
			<UncontrolledPopover
				content="Test"
				placement="bottom"
				showArrow={true}
				triggerType="hover"
			>
				<div
					className={`div`}
				>
					Hello world
				</div>
			</UncontrolledPopover>
		);

		const { container } = render(<DPComponentDefault />);



		const divWithPopUp = container.querySelector("div[aria-haspopup]");

		expect(divWithPopUp).toBeInTheDocument();

		if (divWithPopUp) {
			fireEvent.mouseEnter(divWithPopUp)
			fireEvent.mouseLeave(divWithPopUp)
		}

	});


	test('is rendered 5 - click', () => {

		const DPComponentDefault = wrappedWithTheme(
			<UncontrolledPopover
				content="Test"
				placement="bottom"
				showArrow={true}
				triggerType="hover"
			>
				<div
					className={`div`}
				>
					Hello world
				</div>
			</UncontrolledPopover>
		);

		const { container } = render(<DPComponentDefault />);



		const divWithPopUp = container.querySelector("div[aria-haspopup]");

		expect(divWithPopUp).toBeInTheDocument();

		if (divWithPopUp) {
			fireEvent.click(divWithPopUp)
			fireEvent.click(divWithPopUp)
			fireEvent.click(divWithPopUp)
		}

	});


	test('is rendered 5 - escape', () => {

		const DPComponentDefault = wrappedWithTheme(
			<UncontrolledPopover
				content="Test"
				placement="bottom"
				showArrow={true}
				triggerType="hover"
			>
				<div
					className={`div`}
				>
					Hello world
				</div>
			</UncontrolledPopover>
		);

		const { container } = render(<DPComponentDefault />);



		const divWithPopUp = container.querySelector("div[aria-haspopup]");

		expect(divWithPopUp).toBeInTheDocument();

		if (divWithPopUp) {
			fireEvent.mouseEnter(divWithPopUp)
			expect(container.querySelector("div[aria-expanded='true']")).toBeInTheDocument();
			fireEvent.keyDown(divWithPopUp, {
				key: "Escape",
				code: "Escape",
				keyCode: 27,
				charCode: 27
			});
			//expect(container.querySelector("div[aria-expanded='false']")).toBeInTheDocument();
		}

	});


	test('is rendered 5 - click outside', async () => {

		const DPComponentDefault = wrappedWithTheme(
			<div className='base'>
				<div className="outside">Outside</div>
				<UncontrolledPopover
					content="Test"
					placement="bottom"
					showArrow={true}
					triggerType="click"
				>
					<div
						className={`div`}
					>
						Hello world
					</div>
				</UncontrolledPopover>
			</div>
		);

		const { container } = render(<DPComponentDefault />);


		const divOutside = container.querySelector(".outside");
		const divWithPopUp = container.querySelector("div[aria-haspopup]");

		expect(divOutside).toBeInTheDocument();
		expect(divWithPopUp).toBeInTheDocument();

		if (divWithPopUp && divOutside) {
			fireEvent.click(divWithPopUp)
			await new Promise((r) => setTimeout(r, 3000));
			expect(container.querySelector("div[aria-expanded='true']")).toBeInTheDocument();
			fireEvent.click(divOutside)
			await new Promise((r) => setTimeout(r, 3000));
			//expect(container.querySelector("div[aria-expanded='false']")).toBeInTheDocument();
		}

	});

	test('is rendered 5 - mouse enter and mouse leave on change', () => {



		const DPComponentDefault = wrappedWithTheme(
			<UncontrolledPopover
				content="Test"
				placement="bottom"
				showArrow={true}
				triggerType="hover"
				onChange={(a: boolean) => console.log(a)}
			>
				<div
					className={`div`}
				>
					Hello world
				</div>
			</UncontrolledPopover>
		);

		const { container } = render(<DPComponentDefault />);



		const divWithPopUp = container.querySelector("div[aria-haspopup]");

		expect(divWithPopUp).toBeInTheDocument();

		if (divWithPopUp) {
			fireEvent.mouseEnter(divWithPopUp)
			fireEvent.mouseLeave(divWithPopUp)
		}

	});

	test('is rendered 5 - click on change', () => {



		const DPComponentDefault = wrappedWithTheme(
			<UncontrolledPopover
				content="Test"
				placement="bottom"
				showArrow={true}
				triggerType="hover"
				onChange={(a: boolean) => console.log(a)}
			>
				<div
					className={`div`}
				>
					Hello world
				</div>
			</UncontrolledPopover>
		);

		const { container } = render(<DPComponentDefault />);



		const divWithPopUp = container.querySelector("div[aria-haspopup]");

		expect(divWithPopUp).toBeInTheDocument();

		if (divWithPopUp) {
			fireEvent.click(divWithPopUp)
			fireEvent.click(divWithPopUp)
			fireEvent.click(divWithPopUp)
		}

	});
});