import React from 'react';
import { render, fireEvent, getByRole, getByText, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Slider } from '..';
import { DefaultDisabled, SliderRange } from '../storybook/Slider.stories';

const DefaultSliderChange = (props: any) => {
	const [value, setValue] = React.useState([15]);
	return (
		<Slider
			value={value}
			onChange={({ value }) => value && setValue(value)}
			onFinalChange={({ value }) => console.log(value)}
			data-testid={props['data-testid']}
		>
			Slider label
		</Slider>
	);
};

describe('Slider component', () => {
	afterEach(cleanup);
	expect.extend(toHaveNoViolations);

	test('has no a11y errors', async () => {
		const SliderWithTheme = wrappedWithTheme(<Slider data-testid="epo-slider" value={[15]} />);
		const { container } = render(<SliderWithTheme />);
		const results = await axe(container);
		expect(results).toHaveNoViolations();
	});

	test('is rendered', () => {
		const SliderWithTheme = wrappedWithTheme(<Slider data-testid="epo-slider" value={[15]} />);
		const { getByTestId } = render(<SliderWithTheme />);
		const slider = getByTestId('epo-slider');

		expect(getByText(slider, '15')).toBeInTheDocument();
		expect(getByText(slider, '0')).toBeInTheDocument();
		expect(getByText(slider, '100')).toBeInTheDocument();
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
		const { getByTestId } = render(<SliderRangeWithTheme />);
		const sliderRange = getByTestId('epo-slider-range');

		expect(getByText(sliderRange, '15')).toBeInTheDocument();
		expect(getByText(sliderRange, '35')).toBeInTheDocument();
		expect(getByText(sliderRange, '0')).toBeInTheDocument();
		expect(getByText(sliderRange, '100')).toBeInTheDocument();
	});

	xtest('is rendered and cursor moved', () => {
		// TODO
		const SliderWithTheme = wrappedWithTheme(<DefaultSliderChange data-testid="epo-slider-range" />);
		const { getByTestId } = render(<SliderWithTheme />);
		const slider = getByTestId('epo-slider-range');

		expect(getByRole(slider, 'slider')).toHaveAttribute('value', '15');

		fireEvent.keyDown(getByRole(slider, 'slider'), [50]);
		// fireEvent.keyUp(getByRole(slider, 'slider'), [50]);
		// await fireEvent.mouseDown(getByRole(slider, 'slider'), { target: { value: [15] } });
		// await fireEvent.mouseMove(getByRole(slider, 'slider'), { target: { value: [50] } });
		// await fireEvent.change(getByRole(slider, 'slider', { target: { value: 50 } });

		expect(getByRole(slider, 'slider')).toHaveAttribute('value', '50');
	});
});
