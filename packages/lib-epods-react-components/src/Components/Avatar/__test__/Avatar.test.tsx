import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Avatar } from '..';
import { debug } from 'console';

describe('Avatar component', () => {
	const AvatarComponent = wrappedWithTheme(
		<Avatar name="Avatar component"></Avatar>
		,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('is rendered', () => {
		render(<AvatarComponent />);

		expect(screen.getAllByAltText('Avatar component')).not.toBeNull();
		expect(screen.getByText('AC')).toBeInTheDocument();
	});
});
