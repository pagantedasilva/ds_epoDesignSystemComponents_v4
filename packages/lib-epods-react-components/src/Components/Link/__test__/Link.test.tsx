import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Link } from '../';

describe('Link component', () => {
	const LinkWithThemeDefault = wrappedWithTheme(<Link data-testid="epo-link" />);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<LinkWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered without icon', () => {
		const { getByTestId } = render(<LinkWithThemeDefault />);
		expect(getByTestId('epo-link')).toMatchSnapshot();
	});

	test('is rendered with icon', () => {
		const LinkWithTheme = wrappedWithTheme(<Link data-testid="epo-link-icon" iconBefore="open_in_new" />);
		const { getByText } = render(<LinkWithTheme />);
		expect(getByText('open_in_new')).toBeInTheDocument();
	});
});
