import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { toHaveNoViolations, axe } from 'jest-axe';
import React from 'react';
import { TimePicker } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Label } from '../../Typography';
import { overrides as customOverrides } from '../overrides';

describe('TimePicker component', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  const TimePicker24Format = wrappedWithTheme(
    <div style={{ maxWidth: '450px', height: '250px' }}>
      <Label for="tp-test" className="mb-s">
        TimePicker Test:
      </Label>
      <TimePicker id="tp-test" format="24" data-testid="epo-time" size="default" />
    </div>
  );

  test('has no a11y errors', async () => {
    const { container } = render(<TimePicker24Format />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with default props', () => {
    const TimePickerDefault = wrappedWithTheme(
      <div style={{ maxWidth: '450px', height: '250px' }}>
        <Label for="tp-example" className="mb-s">
          Experimental TimePicker:
        </Label>
        <TimePicker id="tp-example" />
      </div>
    );
    render(<TimePickerDefault />);
  });

  test('should be rendered with 24 hour format', () => {
    const { container } = render(<TimePicker24Format />);
    // element where aria-label CONTAINS *= 24-hour format is in document
    expect(container.querySelector('[aria-label*="24-hour format"]')).toBeInTheDocument();
  });

  test('should render with size mini', () => {
    const TimePickerMini = wrappedWithTheme(
      <div>
        <Label for="tp-test" className="mb-s">
          TimePicker Test:
        </Label>
        <TimePicker id="tp-example" size="mini" />
      </div>
    );
    const { container } = render(<TimePickerMini />);
    const timepicker = container.querySelector('p')?.nextElementSibling;
    expect(timepicker).toHaveStyle('line-height: 20px');
  });

  test('should render with size compact', () => {
    const TimePickerCompact = wrappedWithTheme(
      <div>
        <Label for="tp-test" className="mb-s">
          TimePicker Test:
        </Label>
        <TimePicker id="tp-example" size="compact" />
      </div>
    );
    const { container } = render(<TimePickerCompact />);
    const timepicker = container.querySelector('p')?.nextElementSibling;
    expect(timepicker).toHaveStyle('line-height: 22px');
  });

  test('should render with size large', () => {
    const TimePickerLarge = wrappedWithTheme(
      <div>
        <Label for="tp-test" className="mb-s">
          TimePicker Test:
        </Label>
        <TimePicker id="tp-example" size="large" />
      </div>
    );
    const { container } = render(<TimePickerLarge />);
    const timepicker = container.querySelector('p')?.nextElementSibling;
    expect(timepicker).toHaveStyle('line-height: 28px');
  });

  test('should render with disabled theme', () => {
    const TimePickerDisabled = wrappedWithTheme(
      <div>
        <Label for="tp-test" className="mb-s">
          TimePicker Test:
        </Label>
        <TimePicker id="tp-example" disabled />
      </div>
    );
    const { container } = render(<TimePickerDisabled />);
    const timepicker = container.querySelector('[data-epo*="epo-dropdown"]') as HTMLElement;
    expect(timepicker).toHaveStyle('color: var(--epods--color-text-disabled);');
    expect(timepicker).toHaveStyle('border-left-color: var(--epods--color-border-light);');
    expect(timepicker).toHaveStyle('border-right-color: var(--epods--color-border-light);');
    expect(timepicker).toHaveStyle('border-top-color: var(--epods--color-border-light);');
    expect(timepicker).toHaveStyle('border-bottom-color: var(--epods--color-border-light);');

    /* const computedStyles = getComputedStyle(timepicker);
		const hasDisabledBorderColor = Object.values(computedStyles).some((value) => {
			return value === 'var(--epods--color-border-light)';
		});
		expect(hasDisabledBorderColor).toBe(true); */
  });

  test('should have dropdown closed when rendered and arrow down icon', () => {
    const { container } = render(<TimePicker24Format />);
    expect(container.querySelector('[aria-expanded="false"]')).toBeInTheDocument();
    expect(screen.getByTestId('epo-time').getElementsByClassName('icon-keyboard_arrow_down')[0]).toBeInTheDocument();
  });

  //FIXME actually, the devs need to fix this
  xtest('should expand dropdown when clicked and arrow up icon', async () => {
    render(<TimePicker24Format />);
    await fireEvent.click(screen.getByTestId('epo-time').getElementsByClassName('icon-keyboard_arrow_down')[0]);
    expect(screen.getByText('00:00')).toBeInTheDocument();
    // bugged, waiting for fix to test
    expect(screen.getByTestId('epo-time').getElementsByClassName('icon-keyboard_arrow_up')[0]).toBeInTheDocument();
  });

  test('overrides', () => {
    const props = {
      searchable: true,
      multi: true,
      preset: 'multi',
    };

    customOverrides(props, true, true, 'test', 'testcss');
  });

  test('forwards refs to child component', () => {
    const ref = React.createRef();
    render(<TimePicker ref={ref} />);
    expect(ref.current).not.toBeNull();
  });
});
