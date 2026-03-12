import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { EventDate } from '../';

expect.extend(toHaveNoViolations);

const requiredProps = { variant: 'simple' as const, type: 'date' as const };

describe('EventDate', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders month and day when passed directly', () => {
    render(<EventDate {...requiredProps} month="Jan" date="25" />);

    expect(screen.getByText('Jan')).toBeInTheDocument();
    expect(screen.getByText('25')).toBeInTheDocument();
  });

  it('applies meta version of component attribute', () => {
    const meta = {
      version: '40x',
    };
    const { container } = render(<EventDate {...requiredProps} month="Jan" data-epo={meta.version} />);
    const root = container.querySelector(`[data-epo='${meta.version}']`);
    expect(root).toHaveAttribute('data-epo', meta.version);
  });

  it('omits day if no date is provided', () => {
    render(<EventDate {...requiredProps} month="Jan" />);

    expect(screen.getByText('Jan')).toBeInTheDocument();
    expect(screen.queryByText('25')).not.toBeInTheDocument();
  });

  it('applies a custom className when provided', () => {
    const { container } = render(<EventDate {...requiredProps} month="Jan" date="25" className="my-custom-class" />);

    expect(container.firstChild).toHaveClass('my-custom-class');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<EventDate {...requiredProps} month="Jan" date="25" />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('forwards ref to the wrapping element', () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<EventDate {...requiredProps} ref={ref} month="Jan" date="25" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe('range types', () => {
  it('renders date-range with start and end dates', () => {
    render(<EventDate type="date-range" startDate="10" endDate="20" month="Mar" variant="simple" />);

    expect(screen.getByText('Mar')).toBeInTheDocument();
    expect(screen.getByText('10 - 20')).toBeInTheDocument();
  });

  it('renders month-range with both months', () => {
    render(<EventDate type="month-range" startMonth="Jan" endMonth="Feb" variant="color" />);

    expect(screen.getByText('Jan - Feb')).toBeInTheDocument();
  });

  it('renders month-range with only start month', () => {
    render(<EventDate type="month-range" startMonth="Jan" variant="simple" />);

    expect(screen.getByText('Jan')).toBeInTheDocument();
  });

  it('accepts and applies a custom className for range types', () => {
    const { container } = render(
      <EventDate
        type="month-range"
        startMonth="Jan"
        endMonth="Feb"
        startDate="5"
        endDate="15"
        variant="simple"
        className="range-custom-class"
      />
    );

    expect(container.firstChild).toHaveClass('range-custom-class');
  });
});
