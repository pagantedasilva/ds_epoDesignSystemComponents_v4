import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Tooltip, TestTooltip } from '../';
import { Link } from '../../Link';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Tooltip component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<TestTooltip />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const TooltipComponent = wrappedWithTheme(
			<Tooltip content="Tooltips display short messages">
				<span>
					<Link tabIndex={0} href="#" target="_blank">
						Tooltip stateful example in links
					</Link>
				</span>
			</Tooltip>,
		);

		render(<TooltipComponent />);

		expect(screen.getByText('Tooltip stateful example in links')).toBeInTheDocument();
	});

	test('is rendered when the user hovers the link', () => {
		const TooltipComponent = wrappedWithTheme(
			<Tooltip content="Tooltips display short messages">
				<span>
					<Link tabIndex={0} href="#" target="_blank">
						Tooltip stateful example in links
					</Link>
				</span>
			</Tooltip>,
		);

		render(<TooltipComponent />);
		screen.getByText('Tooltip stateful example in links').focus();

		expect(screen.getByText('Tooltips display short messages')).toBeInTheDocument();
	});
});
