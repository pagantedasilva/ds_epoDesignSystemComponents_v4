import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';

import { Checkbox, TestCheckbox } from '..';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Checkbox component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		const { container } = render(<TestCheckbox />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const CheckboxWithTheme = wrappedWithTheme(
			<Checkbox
				data-testid="epo-checkbox"
				aria-label="Checkbox label"
				data-attr="custom attr"
				id="test-id"
				name="test-name"
				description="Medium description"
				checked={false}
			>
				Checkbox label
			</Checkbox>,
		);

		render(<CheckboxWithTheme />);
		expect(screen.getByText('Checkbox label')).toBeInTheDocument();
		expect(screen.getByText('Medium description')).toBeInTheDocument();
		expect(screen.getByTestId('epo-checkbox')).toContainHTML('aria-checked="false"');
	});

	test('is rendered with icons', () => {
		const CheckboxWithTheme = wrappedWithTheme(
			<Checkbox
				data-testid="epo-checkbox"
				aria-label="Checkbox label"
				data-attr="custom attr"
				id="test-id"
				name="test-name"
				description="Medium description"
				checked
				checkmarkIcon="star"
			>
				Checkbox label
			</Checkbox>,
		);

		render(<CheckboxWithTheme />);
		expect(screen.getByText('star'));
	});

	test('is disabled', () => {
		const CheckboxWithTheme = wrappedWithTheme(
			<Checkbox
				data-testid="epo-checkbox"
				aria-label="Checkbox label"
				data-attr="custom attr"
				id="test-id"
				name="test-name"
				description="Medium description"
				checked={false}
				disabled
				checkmarkIcon="star"
			>
				Checkbox label
			</Checkbox>,
		);

		render(<CheckboxWithTheme />);
		expect(screen.getByTestId('epo-checkbox')).toContainHTML('disabled');
	});

	test('is checked', async () => {
		const CheckboxWithTheme = wrappedWithTheme(
			<Checkbox
				data-testid="epo-checkbox"
				aria-label="Checkbox label"
				data-attr="custom attr"
				id="test-id"
				name="test-name"
				description="Medium description"
				checked
				checkmarkIcon="star"
			>
				Checkbox label
			</Checkbox>,
		);

		render(<CheckboxWithTheme />);
		expect(screen.getByTestId('epo-checkbox')).toContainHTML('aria-checked="true"');
	});
	xtest('is rendered with base checked icon', async () => {
		const CheckboxWithTheme = wrappedWithTheme(
			<Checkbox
				data-testid="epo-checkbox"
				aria-label="Checkbox label"
				data-attr="custom attr"
				id="test-id"
				name="test-name"
				description="Medium description"
				checked
			>
				Checkbox label
			</Checkbox>,
		);

		render(<CheckboxWithTheme />);
		//TODO: review v3.0 :: the icons now are different: look for tag with class "icon-xxxx"
		expect(screen.getByText('checked')).toBeInTheDocument();
	});
	xtest('is rendered with base remove icon', async () => {
		const CheckboxWithTheme = wrappedWithTheme(
			<Checkbox
				data-testid="epo-checkbox"
				aria-label="Checkbox label"
				data-attr="custom attr"
				id="test-id"
				name="test-name"
				description="Medium description"
				isIndeterminate
			>
				Checkbox label
			</Checkbox>,
		);

		render(<CheckboxWithTheme />);
		//TODO: review v3.0 :: the icons now are different: look for tag with class "icon-xxxx"
		expect(screen.getByText('remove')).toBeInTheDocument();
	});
});
