import React from 'react';
import { fireEvent, getByText, render, screen } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { MIcon } from '../';
import { AlternativeText, Tooltip } from '../storybook/Icon.stories';

describe('Icon component', () => {
	test('is rendered ', () => {
		const IconWithTheme = wrappedWithTheme(<MIcon data-testid="epo-icon" icon="warning" aria-hidden="true" />);
		const { getByTestId } = render(<IconWithTheme />);
		expect(getByTestId('epo-icon')).toMatchSnapshot();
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
		const IconTooltipWithTheme = wrappedWithTheme(<Tooltip data-testid="epo-icon-tooltip" icon="warning" />);
		const { getByTestId } = render(<IconTooltipWithTheme />);

		expect(getByTestId('epo-icon-tooltip')).toMatchSnapshot();
		fireEvent.focus(getByText(getByTestId('epo-icon-tooltip'), 'warning'));
		expect(screen.getByText('Hello :)'));
	});
});
