import React from 'react';
import { getByTestId, render, screen } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ButtonGroup } from '..';
import { Base } from '../storybook/ButtonGroup.stories';
import { Button } from '../../Button';
import { IDummyProps } from '../types';

describe('Button-group component', () => {
	test('is rendered', () => {
		const IconWithTheme = wrappedWithTheme(
			<ButtonGroup data-testid="epo-buttongroup" id="id-group" aria-label="asdf" className="mr-xs" selected={[1]}>
				<Button shape="first">Primary</Button>
				<Button iconBefore="edit">Primary</Button>
				<Button iconAfter="edit">Primary</Button>
				<Button iconBefore="edit"></Button>
				<Button>Primary</Button>
				<Button>Primary</Button>
				<Button disabled>Primary</Button>
				<Button shape="last">Primary</Button>
			</ButtonGroup>,
		);
		const { getByTestId } = render(<IconWithTheme />);
		expect(getByTestId('epo-buttongroup')).toMatchSnapshot();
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
