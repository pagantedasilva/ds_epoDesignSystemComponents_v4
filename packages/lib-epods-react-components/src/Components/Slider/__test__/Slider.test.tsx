import React from 'react';
import { render, fireEvent, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Slider } from '..';

const DefaultSliderChange: React.FC<{ 'data-testid'?: string }> = (props) => {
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
  const SliderWithThemeDefault = wrappedWithTheme(<Slider data-testid="epo-slider" value={[15]} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<SliderWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<SliderWithThemeDefault />);
    const slider = screen.getByTestId('epo-slider');

    expect(screen.getByText('15')).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByText('100')).toBeInTheDocument();
    expect(slider.querySelector('[role="slider"]')).toHaveAttribute('value', '15');
    expect(slider.querySelector('[role="slider"]')).toHaveAttribute('aria-valuemin', '0');
    expect(slider.querySelector('[role="slider"]')).toHaveAttribute('aria-valuemax', '100');
  });

  test('is rendered and disabled', () => {
    const SliderDisabledWithTheme = wrappedWithTheme(
      <Slider data-testid="epo-slider-disabled" disabled value={[15]} />
    );
    render(<SliderDisabledWithTheme />);
    const slider = screen.getByLabelText('slider-thumb');

    expect(slider).toHaveAttribute('disabled');
  });

  test('is rendered with range', () => {
    const SliderRangeWithTheme = wrappedWithTheme(<Slider value={[15, 35]} data-testid="epo-slider-range" />);
    render(<SliderRangeWithTheme />);
    const sliderRange = screen.getByTestId('epo-slider-range');

    expect(screen.getByText('15')).toBeInTheDocument();
    expect(screen.getByText('35')).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByText('100')).toBeInTheDocument();
  });

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  async function drag(element: any, { delta, steps = 20, duration = 500 }: any) {
    const rect = element.getBoundingClientRect();
    const from = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    const to = { x: from.x + delta.x, y: from.y + delta.y };

    const step = {
      x: (to.x - from.x) / steps,
      y: (to.y - from.y) / steps,
    };

    const current = { clientX: from.x, clientY: from.y };

    fireEvent.mouseEnter(element, current);
    fireEvent.mouseOver(element, current);
    fireEvent.mouseMove(element, current);
    fireEvent.mouseDown(element, current);
    for (let i = 0; i < steps; i++) {
      current.clientX += step.x;
      current.clientY += step.y;
      await sleep(duration / steps);
      fireEvent.mouseMove(element, current);
    }
    fireEvent.mouseUp(element, current);
  }

  test('is rendered and cursor moved', async () => {
    const SliderWithTheme = wrappedWithTheme(<DefaultSliderChange data-testid="epo-slider-range" />);
    render(<SliderWithTheme />);
    const sliderId = screen.getByTestId('epo-slider-range');

    expect(sliderId.querySelector('[role="slider"]')).toHaveAttribute('value', '15');
    expect(screen.getByText('15')).toBeInTheDocument();

    await drag(sliderId, {
      delta: { x: 50, y: 0 },
    });
  });
});
