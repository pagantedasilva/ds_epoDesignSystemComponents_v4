import React from 'react';
import { render } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Link } from '../';

describe('Link component', () => {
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
