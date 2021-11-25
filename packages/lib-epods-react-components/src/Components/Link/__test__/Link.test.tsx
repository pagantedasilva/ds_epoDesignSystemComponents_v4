import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Link, TestLink } from '../';

describe('Link component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<TestLink />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered without icon', () => {
		const LinkWithTheme = wrappedWithTheme(<Link data-testid="epo-link" />);
		const { getByTestId } = render(<LinkWithTheme />);
		expect(getByTestId('epo-link')).toMatchSnapshot();
	});

	test('is rendered with icon', () => {
		const LinkWithTheme = wrappedWithTheme(<Link data-testid="epo-link-icon" iconBefore="open_in_new" />);
		const { container } = render(<LinkWithTheme />);

		expect(container.querySelector('.icon-open_in_new')).toBeInTheDocument();
		expect(container.querySelector('.icon-open_in_old')).not.toBeInTheDocument();
	});
});
