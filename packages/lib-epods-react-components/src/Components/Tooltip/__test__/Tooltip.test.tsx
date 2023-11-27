import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Tooltip } from '../';
import { Link } from '../../Link';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Tooltip component', () => {
	const TooltipWithThemeDefault = wrappedWithTheme(
		<Tooltip content="Tooltips display short messages">
			<span>
				<Link tabIndex={0} href="#" target="_blank">
					Tooltip stateful example in links
				</Link>
			</span>
		</Tooltip>,
	);

	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<TooltipWithThemeDefault />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		render(<TooltipWithThemeDefault />);

		expect(screen.getByText('Tooltip stateful example in links')).toBeInTheDocument();
	});

	test('is rendered when the user hovers the link', () => {
		render(<TooltipWithThemeDefault />);

		screen.getByText('Tooltip stateful example in links').focus();
		expect(screen.getByText('Tooltips display short messages')).toBeInTheDocument();
	});
});
