import React from 'react';
import { render, screen, cleanup, getByLabelText, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { SplitButton } from '..';

const items = [
	{ id: "001-id", label: 'Send', icon: 'send' },
	{ id: "002-id", label: 'Preview', icon: false },
	{ id: "003-id", label: 'Save', icon: false },
]

describe('Basic component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<SplitButton className="split-base" items={items} />,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.split-base')).toBeInTheDocument();
	});

	test('Send is displayed', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.split-base')).toBeInTheDocument();
		screen.getByText("Send", { selector: "button" });
	});

	test('Clicking the arrow down button', () => {
		const { container } = render(<DPComponentDefault />);
		const button = container.querySelector('button[aria-label="Optional actions"]')
		if (button) {
			fireEvent.click(button)
		}
		screen.getByText("Send", { selector: 'div[data-epo="dropdown-button-item-list"]' });
		screen.getByText("Preview", { selector: 'div[data-epo="dropdown-button-item-list"]' });
		screen.getByText("Save", { selector: 'div[data-epo="dropdown-button-item-list"]' });
	});

	test('Clicking list element', () => {
		const { container } = render(<DPComponentDefault />);
		const button = container.querySelector('button[aria-label="Optional actions"]')
		if (button) {
			fireEvent.click(button)
		}

		const sendButton = container.querySelector('#bui351val-0')
		if (sendButton) {
			fireEvent.click(sendButton)
		}

		screen.getByText("Send", { selector: "button" });
	});

	test('Clicking the arrow down button again', () => {
		const { container } = render(<DPComponentDefault />);
		const button = container.querySelector('button[aria-label="Optional actions"]')
		if (button) {
			fireEvent.click(button)
			fireEvent.click(button)
		}
		screen.getByText("Send", { selector: "button" });
	});


	test('Clicking the send button', () => {
		const { container } = render(<DPComponentDefault />);
		const button = container.querySelector('button[data-key="0"]')
		if (button) {
			fireEvent.click(button)
		}
		screen.getByText("Send", { selector: "button" });
	});

});

describe('Themed component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<SplitButton theme="secondary" className="split-base" items={items} />,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors on secondary', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('[data-theme="secondary"]')).toBeInTheDocument();
	});
});

describe('Sized component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<SplitButton size="compact" className="split-base" items={items} />,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors on compact', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('[data-size="compact"]')).toBeInTheDocument();
	});
});

describe('HideSelected component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<SplitButton hideSelected className="split-base" items={items} />,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('[data-hideselected="true"]')).toBeInTheDocument();
	});
});

describe('ToogleActionButton component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<SplitButton
			actionButtonProps={{ 'data-testid': "epo-toggle-state", 'aria-label': 'Send' }}
			hideSelected
			className="split-base"
			items={items} />,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	xtest('is rendered', () => {
		const { container, getByTestId } = render(<DPComponentDefault />);
		const actionBtn = getByTestId('epo-toggle-state');
		expect(container.querySelector('[data-testid="epo-toggle-state"]')).toHaveAttribute('data-active', 'false');
		fireEvent.click(actionBtn);
		expect(container.querySelector('[data-testid="epo-toggle-state"]')).toHaveAttribute('data-active', 'true');
	});
});

describe('LabelFromOptions component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<SplitButton className="split-base" items={items} />,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered with label', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(screen.getByText('Send')).toBeInTheDocument();
	});

	test('Clicking list element', () => {
		const { container } = render(<DPComponentDefault />);
		const button = container.querySelector('button[aria-label="Optional actions"]')
		if (button) {
			fireEvent.click(button)
		}

		const sendButton = container.querySelector('li:nth-child(2)')
		if (sendButton) {
			fireEvent.click(sendButton)
		}

		screen.getByText("Preview", { selector: "button" });
	});
});


describe('labeled component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<SplitButton className="split-labeled" label="choose" icon="mode_edit"
			labeledBy="icon-label" items={items} />,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.split-labeled')).toBeInTheDocument();
	});

	test('is rendered with icons', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.icon-mode_edit')).toBeInTheDocument();
	});

	test('is rendered with icons', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.icon-mode_edit')).toBeInTheDocument();
	});

	test('is rendered with label', async () => {
		const { container } = render(<DPComponentDefault />);
		expect(screen.getByText('choose')).toBeInTheDocument();
	});

});


describe('disabled component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<SplitButton className="split-disabled" disabled items={items} />,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.split-disabled')).toBeInTheDocument();
	});

	xtest('is disabled', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.split-disabled')).toBeInTheDocument();
	});
});

describe('sizes component', () => {
	const DPComponentDefault = wrappedWithTheme(
		<SplitButton size="compact" className="split-size" items={items} />,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<DPComponentDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.split-size')).toBeInTheDocument();
	});

	xtest('is compact', () => {
		const { container } = render(<DPComponentDefault />);
		expect(container.querySelector('.split-size')).toBeInTheDocument();
	});
});
