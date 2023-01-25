import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Examiner } from '..';
import { debug } from 'console';

describe('Examiner component', () => {
	const ExaminerComponent = wrappedWithTheme(
		<Examiner name="Examiner component" code="EX"></Examiner>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<ExaminerComponent />);

		expect(screen.getAllByAltText('Examiner component')).not.toBeNull();
		expect(screen.getByText('EX')).toBeInTheDocument();
	});
});
