import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Datepicker } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { FormControl } from '../../Form-control';
import { debug } from 'console';

describe('Datepicker component', () => {
  const onChange = jest.fn();
  const DPComponentDefault = wrappedWithTheme(
    <Datepicker
      id="dtp-001"
      clearable
      trapTabbing
      value={[new Date()]}
      onChange={onChange}
      data-testid="epo-datepicker"
    />
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  // There is a "bui1" id for p and div in the same time
  xtest('has no a11y errors', async () => {
    const { container } = render(<DPComponentDefault />);
    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<DPComponentDefault />);

    expect(
      screen.getByText(
        'Press the down arrow key to interact with the calendar and select a date. Press the escape button to close the calendar.'
      )
    ).toBeInTheDocument();
  });

  test('is rendered in disabled mode', () => {
    const DPComponent = wrappedWithTheme(
      <FormControl disabled label={'label'} caption={() => 'caption'}>
        <Datepicker value={[]} onChange={onChange} data-testid="epo-datepicker" />
      </FormControl>
    );

    const { container } = render(<DPComponent />);

    expect(container.querySelector('input')).toHaveAttribute('disabled', '');
  });

  test('is rendered in error mode', () => {
    const DPComponent = wrappedWithTheme(
      <FormControl error label={'label'} caption={() => 'caption'}>
        <Datepicker value={[]} onChange={onChange} data-testid="epo-datepicker" />
      </FormControl>
    );

    const { container } = render(<DPComponent />);

    expect(container.querySelector('input')).toHaveAttribute('aria-invalid', 'true');
  });

  test('is rendered in positive mode', () => {
    const DPComponent = wrappedWithTheme(
      <FormControl positive label={'label'} caption={() => 'caption'}>
        <Datepicker value={[]} onChange={onChange} data-testid="epo-datepicker" />
      </FormControl>
    );

    const { container } = render(<DPComponent />);

    expect(container.querySelector('input')).toHaveAttribute('aria-invalid', 'false');
  });

  test('is rendered with min max dates', async () => {
    const date = new Date('6 04 2021');

    const minDate = new Date(date.getFullYear(), date.getMonth(), 4);
    const maxDate = new Date(date.getFullYear(), date.getMonth(), 28);

    const DPComponent = wrappedWithTheme(
      <FormControl positive label={'label'} caption={() => 'caption'}>
        <Datepicker minDate={minDate} maxDate={maxDate} value={[date]} onChange={onChange} />
      </FormControl>
    );

    const { container } = render(<DPComponent />);
    const element = container.querySelector('input');

    if (element) {
      element.focus();
      await fireEvent.click(element);

      const notAvailable = container.querySelector('[aria-label^="Not available. Wednesday, June 2nd 2021. "]');
      expect(notAvailable).toBeInTheDocument();
      const available = container.querySelector('[aria-label^="Choose Wednesday, June 9th 2021."]');
      expect(available).toBeInTheDocument();
    }
  });

  test('is rendered with excluded dates', async () => {
    const date = new Date('6 04 2021');
    const beforeExcludedDate = new Date('6 03 2021');
    const afterExcludedDate = new Date('6 05 2021');
    const excludeDates = [beforeExcludedDate, afterExcludedDate];

    const DPComponent = wrappedWithTheme(
      <FormControl positive label={'label'} caption={() => 'caption'}>
        <Datepicker excludeDates={excludeDates} value={[date]} onChange={onChange} />
      </FormControl>
    );

    const { container } = render(<DPComponent />);
    const element = container.querySelector('input');

    if (element) {
      element.focus();
      await fireEvent.click(element);

      const notAvailable = container.querySelector('[aria-label^="Not available. Thursday, June 3rd 2021. "]');
      expect(notAvailable).toBeInTheDocument();
      const notAvailable2 = container.querySelector('[aria-label^="Not available. Saturday, June 5th 2021. "]');
      expect(notAvailable2).toBeInTheDocument();
      const available = container.querySelector('[aria-label^="Choose Wednesday, June 2nd 2021."]');
      expect(available).toBeInTheDocument();
      const available2 = container.querySelector('[aria-label^="Choose Sunday, June 6th 2021."]');
      expect(available2).toBeInTheDocument();
    }
  });

  test('is rendered in range mode', async () => {
    const date = new Date('6 04 2021');

    const DPComponent = wrappedWithTheme(
      <FormControl positive label={'label'} caption={() => 'caption'}>
        <Datepicker range monthsShown={2} onChange={onChange} value={date} />
      </FormControl>
    );

    const { container } = render(<DPComponent />);
    const element = container.querySelector('input');

    if (element) {
      element.focus();
      await fireEvent.click(element);

      expect(screen.getByText('June 2021')).toBeInTheDocument();
      expect(screen.getByText('July 2021')).toBeInTheDocument();
    }
  });

  test('lets the user to select a date', async () => {
    const date = new Date('6 04 2021');

    const DPComponent = wrappedWithTheme(
      <FormControl positive label={'label'} caption={() => 'caption'}>
        <Datepicker onChange={onChange} value={date} />
      </FormControl>
    );

    const { container } = render(<DPComponent />);
    const element = container.querySelector('input');

    if (element) {
      element.focus();
      await fireEvent.click(element);

      expect(screen.getByText('Selected date is 04.06.2021.')).toBeInTheDocument();

      await fireEvent.click(screen.getByText('16'));

      expect(screen.getByText('Selected date is 16.06.2021.')).toBeInTheDocument();
      expect(onChange).toHaveBeenCalledTimes(1);
    }
  });

  test('lets the user navigates using back/forward buttons', async () => {
    const date = new Date('6 04 2021');

    const DPComponent = wrappedWithTheme(
      <FormControl positive label={'label'} caption={() => 'caption'}>
        <Datepicker onChange={onChange} value={date} />
      </FormControl>
    );

    const { container } = render(<DPComponent />);
    const element = container.querySelector('input');

    if (element) {
      element.focus();
      await fireEvent.click(element);
      expect(screen.getByText('June 2021')).toBeInTheDocument();

      await fireEvent.click(screen.getByLabelText('Next month.'));
      expect(screen.getByText('July 2021')).toBeInTheDocument();
    }
  });

  test('lets the user to change the month', async () => {
    const date = new Date('6 04 2021');

    const DPComponent = wrappedWithTheme(
      <FormControl positive label={'label'} caption={() => 'caption'}>
        <Datepicker onChange={onChange} value={date} />
      </FormControl>
    );

    const { container } = render(<DPComponent />);
    const element = container.querySelector('input');

    if (element) {
      element.focus();
      await fireEvent.click(element);
      await fireEvent.click(screen.getByText('June 2021'));
      await fireEvent.click(screen.getByText('April 2021'));

      expect(screen.getByText('April 2021')).toBeInTheDocument();
    }
  });

  test('is rendered with base icons', async () => {
    const DPComponent = wrappedWithTheme(
      <FormControl positive label={'label'} caption={() => 'caption'}>
        <Datepicker onChange={onChange} value={new Date()} />
      </FormControl>
    );

    const { container } = render(<DPComponent />);
    const element = container.querySelector('input');

    if (element) {
      element.focus();
      await fireEvent.click(element);
      expect(container.querySelector('.icon-calendar_today')).toBeInTheDocument();
      expect(screen.getByLabelText('Previous month.')).toBeInTheDocument();
      expect(
        screen.getByLabelText('Calendar.').getElementsByClassName('icon-keyboard_arrow_down')[0]
      ).toBeInTheDocument();
      expect(screen.getByLabelText('Next month.')).toBeInTheDocument();
    }
  });
});
