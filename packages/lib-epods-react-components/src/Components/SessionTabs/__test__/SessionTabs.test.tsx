import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import SessionTabs from '../component/SessionTabs/SessionTabs';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('SessionTabs component', () => {

	const SessionTabsComponent = wrappedWithTheme(
		<div style={{ width: '400px', marginLeft: '40px' }}>
			<SessionTabs />
		</div>,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('sample test', () => {
		render(<SessionTabsComponent />);

		expect(screen.getByText('Test tab 1')).toBeInTheDocument();
	});

});
