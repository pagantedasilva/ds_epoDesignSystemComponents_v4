import React from 'react';
import { fireEvent, render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { MIcon, TestMIcon } from '../';
import { AlternativeText } from '../storybook/Icon.stories';
import { Tooltip } from '../../../Components/Tooltip';

describe('Icon component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const { container } = render(<TestMIcon />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered ', () => {
		const IconWithTheme = wrappedWithTheme(<MIcon data-testid="epo-icon" icon="warning" aria-hidden="true" />);
		const { getByTestId } = render(<IconWithTheme />);
		expect(getByTestId('epo-icon')).toBeInTheDocument();
	});

	test('is rendered with alternative text', () => {
		const IconWithTheme = wrappedWithTheme(<AlternativeText data-testid="epo-icon-alternative" icon="apps" />);
		const { getByTestId, getByText } = render(<IconWithTheme />);
		const iconTestId = getByTestId('epo-icon-alternative');

		expect(getByText('apps')).toBeInTheDocument();
		expect(iconTestId).toHaveAttribute('aria-label', 'Global menu');
		expect(iconTestId).toHaveAttribute('title', 'Global menu');
	});

	test('is rendered with tooltip', () => {
		const IconTooltipWithTheme = wrappedWithTheme(
			<Tooltip content="Hello :)" data-testid="epo-icon-tooltip" placement="bottom">
				<MIcon role="button" tabindex={0} icon="warning" data-testid="epo-icon"></MIcon>
			</Tooltip>,
		);
		const { getByTestId } = render(<IconTooltipWithTheme />);

		fireEvent.focus(getByTestId('epo-icon'));
		expect(screen.getByText('Hello :)'));
	});
});
