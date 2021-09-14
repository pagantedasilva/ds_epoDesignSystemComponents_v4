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
		const { getByText, container } = render(<LinkWithTheme />);
		expect(getByText('open_in_new')).toBeInTheDocument();

		const linkParent = container.firstChild;
		const link = linkParent?.firstChild;

		expect(container).toBeInTheDocument();
		expect(linkParent).toBeInTheDocument();
		expect(linkParent).not.toHaveClass();
		expect(link).toHaveClass(
			'd-inline-flex epo_ae epo_af epo_ag epo_ah epo_ai epo_aj epo_ak epo_al epo_am epo_an epo_ao epo_ap epo_aq epo_ar epo_as epo_at epo_au epo_av',
		);
	});
});
