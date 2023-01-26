import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { RoleIndicator } from '..';
import { debug } from 'console';

describe('RoleIndicator component', () => {
	const RoleIndicatorComponent = wrappedWithTheme(
		<div style={{width: '300px'}}>
		<RoleIndicator name="RoleIndicator component" code="EX"></RoleIndicator>
		</div>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	xtest('is rendered', () => {
		render(<RoleIndicatorComponent />);

		expect(screen.getAllByAltText('RoleIndicator component')).not.toBeNull();
		expect(screen.getByText('EX')).toBeInTheDocument();
	});
});
