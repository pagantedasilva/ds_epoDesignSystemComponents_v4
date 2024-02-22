import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { DossierNumber } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Dossier number component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('has no a11y errors', async () => {
		// const DossierNumberWithTheme = wrappedWithTheme(<DossierNumber />);
		// const { container } = render(<ButtonWithTheme />);
		// const results = await axe(container);
		// expect(results).toHaveNoViolations();
	});
});
