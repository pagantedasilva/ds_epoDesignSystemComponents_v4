import React from 'react';
import { getByTestId, render, screen } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ButtonGroup } from '..';
import { Base } from '../storybook/ButtonGroup.stories';

describe('Button-group component', () => {
	test('is rendered', () => {
		const IconWithTheme = wrappedWithTheme(<Base data-testid="epo-buttongroup" />);
		const { getByTestId } = render(<IconWithTheme />);
		expect(getByTestId('epo-icon')).toMatchSnapshot();
	});

	// test('is rendered with buttons', () => {
	// 	const IconWithTheme = wrappedWithTheme(<ButtonGroup data-testid="epo-buttongroup" />);
	// 	const { getByTestId } = render(<IconWithTheme />);
	// 	expect(getByTestId('epo-icon')).toMatchSnapshot();
	// });
	// test('is rendered with radio buttons', () => {
	// 	const IconWithTheme = wrappedWithTheme(<ButtonGroup data-testid="epo-buttongroup" />);
	// 	const { getByTestId } = render(<IconWithTheme />);
	// 	expect(getByTestId('epo-icon')).toMatchSnapshot();
	// });
	// test('is rendered with checkbox buttons', () => {
	// 	const IconWithTheme = wrappedWithTheme(<ButtonGroup data-testid="epo-buttongroup" />);
	// 	const { getByTestId } = render(<IconWithTheme />);
	// 	expect(getByTestId('epo-icon')).toMatchSnapshot();
	// });
	// test('is rendered with dropdown buttons', () => {
	// 	const IconWithTheme = wrappedWithTheme(<ButtonGroup data-testid="epo-buttongroup" />);
	// 	const { getByTestId } = render(<IconWithTheme />);
	// 	expect(getByTestId('epo-icon')).toMatchSnapshot();
	// });
	// test('is rendered with disabled state', () => {
	// 	const IconWithTheme = wrappedWithTheme(<ButtonGroup data-testid="epo-buttongroup" />);
	// 	const { getByTestId } = render(<IconWithTheme />);
	// 	expect(getByTestId('epo-icon')).toMatchSnapshot();
	// });
	// test('is rendered with tooltip', () => {
	// 	const IconWithTheme = wrappedWithTheme(<ButtonGroup data-testid="epo-buttongroup" />);
	// 	const { getByTestId } = render(<IconWithTheme />);
	// 	expect(getByTestId('epo-icon')).toMatchSnapshot();
	// });
});
