import React from 'react';
import { render, screen } from "@testing-library/react";

import { Button } from '../';

describe('button component', () => {
	test('is rendered', () => {
		const { getByTestId } = render(<Button theme="primary">click me</Button>);
		expect(getByTestId('epo-button')).toHaveAttribute('theme', 'primary');
	});

	test('is rendered with text', () => {
		const { getByRole } = render(<Button text="text button">click me</Button>);
		getByRole('button', {name: /click me text button/i})
	});

	test('is rendered with shape', () => {
		const { getByTestId } = render(<Button shape="pill">click me</Button>);
		expect(getByTestId('epo-button')).toHaveAttribute('shape', 'pill');
	});

	test('is rendered with secondary theme and icon before', () => {
		const { getByTestId, getByText } = render(<Button theme="secondary" iconBefore="warning">click me</Button>);

		expect(getByTestId('epo-button')).toHaveAttribute('theme', 'secondary');
		screen.getByText('warning')
	});

	test('is rendered with tertiary theme and icon after', () => {
		const { getByTestId, getByText } = render(<Button theme="tertiary" iconAfter="check">click me</Button>);

		expect(getByTestId('epo-button')).toHaveAttribute('theme', 'tertiary');
		screen.getByText('check')
	});

	test('is rendered in radio mode', () => {
		const { getByTestId} = render(<Button theme="tertiary" mode="radio">click me</Button>);

		const button = getByTestId('epo-button');
		expect(button).toHaveAttribute('mode', 'radio');
		expect(button).toHaveAttribute('aria-checked', "false");
	});

	test('is rendered in checkbox mode and is selected', () => {
		const { getByTestId} = render(<Button theme="tertiary" mode="checkbox" isSelected>click me</Button>);

		const button = screen.getByTestId('epo-button');
		expect(button).toHaveAttribute('mode', 'checkbox');
		expect(button).toHaveAttribute('aria-checked', "true");
	});
})
