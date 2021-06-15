import React from 'react';
import { render, fireEvent, screen, getByRole, getAllByRole } from '@testing-library/react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Slider } from '..';
import { DefaultDisabled, SliderRange } from '../storybook/Slider.stories';

describe('Slider component', () => {
	test('is rendered', () => {
		const SliderWithTheme = wrappedWithTheme(<Slider data-testid="epo-slider" value={[15]} />);
		const { getByTestId } = render(<SliderWithTheme />);
		const slider = getByTestId('epo-slider');

		expect(screen.getByText('15')).toBeInTheDocument();
		expect(screen.getByText('0')).toBeInTheDocument();
		expect(screen.getByText('100')).toBeInTheDocument();
		expect(getByRole(slider, 'slider')).toHaveAttribute('value', '15');
		expect(getByRole(slider, 'slider')).toHaveAttribute('aria-valuemin', '0');
		expect(getByRole(slider, 'slider')).toHaveAttribute('aria-valuemax', '100');
	});

	test('is rendered and disabled', () => {
		const SliderDisabledWithTheme = wrappedWithTheme(
			<DefaultDisabled data-testid="epo-slider-disabled" disabled />,
		);
		const { getByTestId } = render(<SliderDisabledWithTheme />);
		expect(getByTestId('epo-slider-disabled')).toMatchSnapshot();
	});

	test('is rendered with range', () => {
		const SliderRangeWithTheme = wrappedWithTheme(<SliderRange data-testid="epo-slider-range" />);
		render(<SliderRangeWithTheme />);

		expect(screen.getByText('15')).toBeInTheDocument();
		expect(screen.getByText('35')).toBeInTheDocument();
		expect(screen.getByText('0')).toBeInTheDocument();
		expect(screen.getByText('100')).toBeInTheDocument();
	});

	xtest('is rendered and cursor moved', async () => {
		// TODO
		const cursorMove = jest.fn();
		const SliderWithTheme = wrappedWithTheme(
			<Slider
				value={[15]}
				onChange={({ value }) => value && cursorMove(value)}
				onFinalChange={({ value }) => console.log(value)}
				data-testid="epo-slider-range"
			/>,
		);
		const { getByTestId } = render(<SliderWithTheme />);
		const slider = getByTestId('epo-slider-range');

		expect(getByRole(slider, 'slider')).toHaveAttribute('value', '15');

		await fireEvent.mouseDown(getByTestId('epo-slider-range'), { target: { value: [15] } });
		await fireEvent.mouseMove(getByTestId('epo-slider-range'), { target: { value: [50] } });
		await fireEvent.click(screen.getByText('100'));
		await fireEvent.mouseDown(screen.getByText('15'));
		await fireEvent.mouseMove(screen.getByText('100'));
		await fireEvent.change(slider, { target: { value: 50 } });

		expect(slider).toHaveAttribute('value', '50');
		expect(getByRole(slider, 'slider')).toHaveAttribute('value', '50');
		expect(cursorMove).toBeCalled();
	});
});
