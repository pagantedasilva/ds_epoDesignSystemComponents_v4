import React from 'react';
import { render, fireEvent, getByRole, getByText, cleanup, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Slider } from '..';
import { CircleModeDisabled } from '../storybook/Behaviours.Disabled.docs.stories';
import { Range } from '../storybook/Behaviours.Range.docs.stories';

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
  const SliderWithThemeDefault = wrappedWithTheme(<Slider data-testid="epo-slider" value={[15]} />);

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<SliderWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<SliderWithThemeDefault />);
    const slider = getByTestId('epo-slider');

    expect(getByText(slider, '15')).toBeInTheDocument();
    expect(getByText(slider, '0')).toBeInTheDocument();
    expect(getByText(slider, '100')).toBeInTheDocument();
    expect(getByRole(slider, 'slider')).toHaveAttribute('value', '15');
    expect(getByRole(slider, 'slider')).toHaveAttribute('aria-valuemin', '0');
    expect(getByRole(slider, 'slider')).toHaveAttribute('aria-valuemax', '100');
  });

  test('is rendered and disabled', () => {
    const SliderDisabledWithTheme = wrappedWithTheme(<CircleModeDisabled data-testid="epo-slider-disabled" disabled />);
    const { getByTestId } = render(<SliderDisabledWithTheme />);
    expect(getByTestId('epo-slider-disabled')).toMatchSnapshot();
  });

  test('is rendered with range', () => {
    const SliderRangeWithTheme = wrappedWithTheme(<Range data-testid="epo-slider-range" />);
    const { getByTestId } = render(<SliderRangeWithTheme />);
    const sliderRange = getByTestId('epo-slider-range');

    expect(getByText(sliderRange, '15')).toBeInTheDocument();
    expect(getByText(sliderRange, '35')).toBeInTheDocument();
    expect(getByText(sliderRange, '0')).toBeInTheDocument();
    expect(getByText(sliderRange, '100')).toBeInTheDocument();
  });

  function isElement(obj: any) {
    if (typeof obj !== 'object') {
      return false;
    }
    let prototypeStr, prototype;
    do {
      prototype = Object.getPrototypeOf(obj);
      // to work in iframe
      prototypeStr = Object.prototype.toString.call(prototype);
      // '[object Document]' is used to detect document
      if (prototypeStr === '[object Element]' || prototypeStr === '[object Document]') {
        return true;
      }
      obj = prototype;
      // null is the terminal of object
    } while (prototype !== null);
    return false;
  }

  function getElementClientCenter(element: any) {
    const { left, top, width, height } = element.getBoundingClientRect();
    return {
      x: left + width / 2,
      y: top + height / 2,
    };
  }

  const getCoords = (charlie: any) => (isElement(charlie) ? getElementClientCenter(charlie) : charlie);

  const sleep = (ms: number) =>
    new Promise((resolve) => {
      setTimeout(resolve, ms);
    });

  async function drag(element: any, { to: inTo, delta, steps = 20, duration = 500 }: any) {
    const from = getElementClientCenter(element);
    const to = delta
      ? {
          x: from.x + delta.x,
          y: from.y + delta.y,
        }
      : getCoords(inTo);

    const step = {
      x: (to.x - from.x) / steps,
      y: (to.y - from.y) / steps,
    };

    const current = {
      clientX: from.x,
      clientY: from.y,
    };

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

  xtest('is rendered and cursor moved', async () => {
    // TODO
    const SliderWithTheme = wrappedWithTheme(<DefaultSliderChange data-testid="epo-slider-range" />);
    const { getByTestId } = render(<SliderWithTheme />);
    const sliderId = getByTestId('epo-slider-range');

    expect(getByRole(sliderId, 'slider')).toHaveAttribute('value', '15');
    expect(getByText(sliderId, '15')).toBeInTheDocument();

    await drag(sliderId, {
      delta: { x: 10, y: 0 },
    });

    screen.debug();
    // expect(getByRole(sliderId, 'slider')).toHaveAttribute('value', '[50]');
  });
});
