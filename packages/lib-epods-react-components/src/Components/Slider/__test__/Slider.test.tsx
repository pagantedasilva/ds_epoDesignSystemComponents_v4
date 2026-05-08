import React from 'react';
import { render, fireEvent, screen, cleanup, getByRole, act, waitFor, within } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Slider } from '..';
import { handleKeyDown } from '../utils';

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

  beforeEach(() => {
    Element.prototype.getBoundingClientRect = jest.fn(() => ({
      width: 200,
      height: 40,
      top: 0,
      left: 0,
      bottom: 20,
      right: 200,
      x: 0,
      y: 0,
      toJSON: jest.fn(),
    }));
  });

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
    const slider = screen.getByRole('slider');

    expect(slider).toHaveAttribute('disabled');
    expect(slider).toHaveAttribute('aria-disabled', 'true');
  });

  test('is rendered with range', () => {
    const SliderRangeWithTheme = wrappedWithTheme(<Slider value={[15, 35]} data-testid="epo-slider-range" />);
    render(<SliderRangeWithTheme />);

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

    const thumb = getByRole(sliderId, 'slider');

    await act(async () => {
      await drag(thumb, {
        delta: { x: 10, y: 0 },
      });
    });

    await waitFor(() => {
      expect(getByRole(sliderId, 'slider')).toHaveAttribute('value', '55');
    });
  });

  test('is rendered with custom min/max values', async () => {
    const SliderWithTheme = wrappedWithTheme(<Slider value={[15]} min={10} max={125} data-testid="epo-slider-range" />);
    render(<SliderWithTheme />);
    const sliderId = screen.getByTestId('epo-slider-range');
    const view = within(sliderId);

    expect(sliderId.querySelector('[role="slider"]')).toHaveAttribute('aria-valuemin', '10');
    expect(sliderId.querySelector('[role="slider"]')).toHaveAttribute('aria-valuemax', '125');
    expect(view.getByText('10')).toBeInTheDocument();
    expect(view.getByText('125')).toBeInTheDocument();
  });
});

function keyEvent(code: string): Pick<KeyboardEvent, 'code' | 'preventDefault'> {
  return {
    code,
    preventDefault: jest.fn(),
  } as Pick<KeyboardEvent, 'code' | 'preventDefault'>;
}

describe('handleKeyDown', () => {
  const min = 10;
  const max = 125;

  test('delegates non-Home/End keys to defaultKeyDown', () => {
    const defaultKeyDown = jest.fn();
    const onChange = jest.fn();
    const e = keyEvent('ArrowRight');

    handleKeyDown(e, [40], 0, onChange, min, max, defaultKeyDown, false);

    expect(defaultKeyDown).toHaveBeenCalledTimes(1);
    expect(defaultKeyDown).toHaveBeenCalledWith(e);
  });

  test('does not call defaultKeyDown for Home', () => {
    const defaultKeyDown = jest.fn();
    const onChange = jest.fn();
    const e = keyEvent('Home');

    handleKeyDown(e, [40], 0, onChange, min, max, defaultKeyDown, false);

    expect(defaultKeyDown).not.toHaveBeenCalled();
    expect(e.preventDefault).toHaveBeenCalled();
    expect(onChange).toHaveBeenCalledWith({ value: [min] });
  });

  test('does not call defaultKeyDown for End', () => {
    const defaultKeyDown = jest.fn();
    const onChange = jest.fn();
    const e = keyEvent('End');

    handleKeyDown(e, [40], 0, onChange, min, max, defaultKeyDown, false);

    expect(defaultKeyDown).not.toHaveBeenCalled();
    expect(e.preventDefault).toHaveBeenCalled();
    expect(onChange).toHaveBeenCalledWith({ value: [max] });
  });

  describe('range slider', () => {
    test('Home on first thumb moves it to min', () => {
      const onChange = jest.fn();
      const e = keyEvent('Home');

      handleKeyDown(e, [15, 35], 0, onChange, min, max, jest.fn(), false);

      expect(onChange).toHaveBeenCalledWith({ value: [min, 35] });
    });

    test('End on first thumb moves it to next thumb value', () => {
      const onChange = jest.fn();
      const e = keyEvent('End');

      handleKeyDown(e, [15, 35], 0, onChange, min, max, jest.fn(), false);

      expect(onChange).toHaveBeenCalledWith({ value: [35, 35] });
    });

    test('Home on second thumb moves it to prev thumb value', () => {
      const onChange = jest.fn();
      const e = keyEvent('Home');

      handleKeyDown(e, [15, 35], 1, onChange, min, max, jest.fn(), false);

      expect(onChange).toHaveBeenCalledWith({ value: [15, 15] });
    });

    test('End on second thumb moves it to max', () => {
      const onChange = jest.fn();
      const e = keyEvent('End');

      handleKeyDown(e, [15, 35], 1, onChange, min, max, jest.fn(), false);

      expect(onChange).toHaveBeenCalledWith({ value: [15, max] });
    });
  });
});
