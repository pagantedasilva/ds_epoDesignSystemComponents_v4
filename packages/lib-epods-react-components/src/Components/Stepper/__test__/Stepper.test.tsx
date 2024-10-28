import { cleanup, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Stepper } from '../../Stepper';

describe('Stepper Component', () => {
  const testId = 'epo-stepper';

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  const StepperDotVariant = (props: any) => {
    const [activeIndex, setActiveIndex] = React.useState(2);
    const interactiveItems = [
      {
        label: 'Personal',
        command: () => {},
      },
      {
        label: 'Seat',
        command: () => {},
      },
      {
        label: 'Payment',
        command: () => {},
      },
      {
        label: 'Confirmation',
        command: () => {},
      },
    ];

    return (
      <div style={{ display: 'flex', justifyContent: 'center', width: '700px' }}>
        <Stepper
          model={interactiveItems}
          activeIndex={activeIndex}
          onSelect={(e) => setActiveIndex(e.index)}
          readOnly={false}
          variant="dot"
        />
      </div>
    );
  };
  const StepperWithDotTheme = wrappedWithTheme(<StepperDotVariant data-testid={testId} />);

  xtest('has no a11y errors', async () => {
    const { container } = render(<StepperWithDotTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with dot variant', () => {
    render(<StepperWithDotTheme />);
    expect(screen.getByTestId('epo-step')).toMatchSnapshot();
  });

  const StepperCircleNumberVariant = (props: any) => {
    const [activeIndex, setActiveIndex] = React.useState(2);
    const interactiveItems = [
      {
        label: 'Personal',
        command: () => {},
      },
      {
        label: 'Seat',
        command: () => {},
      },
      {
        label: 'Payment',
        command: () => {},
      },
      {
        label: 'Confirmation',
        command: () => {},
      },
    ];

    return (
      <div style={{ display: 'flex', justifyContent: 'center', width: '700px' }}>
        <Stepper
          model={interactiveItems}
          activeIndex={activeIndex}
          onSelect={(e) => setActiveIndex(e.index)}
          readOnly={false}
          variant="circle-number"
        />
      </div>
    );
  };
  const StepperWithCircleNumber = wrappedWithTheme(<StepperCircleNumberVariant data-testid={testId} />);
  test('is rendered with circle-number variant', () => {
    render(<StepperWithCircleNumber />);
    expect(screen.getByTestId('epo-step')).toMatchSnapshot();
  });

  const StepperSquareNumberVariant = (props: any) => {
    const [activeIndex, setActiveIndex] = React.useState(2);
    const interactiveItems = [
      {
        label: 'Personal',
        command: () => {},
      },
      {
        label: 'Seat',
        command: () => {},
      },
      {
        label: 'Payment',
        command: () => {},
      },
      {
        label: 'Confirmation',
        command: () => {},
      },
    ];

    return (
      <div style={{ display: 'flex', justifyContent: 'center', width: '700px' }}>
        <Stepper
          model={interactiveItems}
          activeIndex={activeIndex}
          onSelect={(e) => setActiveIndex(e.index)}
          readOnly={false}
          variant="square-number"
        />
      </div>
    );
  };
  const StepperWithSquareNumber = wrappedWithTheme(<StepperSquareNumberVariant data-testid={testId} />);
  test('is rendered with square-number variant', () => {
    render(<StepperWithSquareNumber />);
    expect(screen.getByTestId('epo-step')).toMatchSnapshot();
  });

  const StepperSquareIconVariant = (props: any) => {
    const [activeIndex, setActiveIndex] = React.useState(2);
    const interactiveItems = [
      {
        label: 'Personal',
        command: () => {},
      },
      {
        label: 'Seat',
        command: () => {},
      },
      {
        label: 'Payment',
        command: () => {},
      },
      {
        label: 'Confirmation',
        command: () => {},
      },
    ];

    return (
      <div style={{ display: 'flex', justifyContent: 'center', width: '700px' }}>
        <Stepper
          model={interactiveItems}
          activeIndex={activeIndex}
          onSelect={(e) => setActiveIndex(e.index)}
          readOnly={false}
          variant="square-icon"
        />
      </div>
    );
  };
  const StepperWithSquareIcon = wrappedWithTheme(<StepperSquareIconVariant data-testid={testId} />);
  test('is rendered with square-icon variant', () => {
    render(<StepperWithSquareIcon />);
    expect(screen.getByTestId('epo-step')).toMatchSnapshot();
  });

  const StepperSquareIconCenterVariant = (props: any) => {
    const [activeIndex, setActiveIndex] = React.useState(2);
    const interactiveItems = [
      {
        label: 'Personal',
        command: () => {},
      },
      {
        label: 'Seat',
        command: () => {},
      },
      {
        label: 'Payment',
        command: () => {},
      },
      {
        label: 'Confirmation',
        command: () => {},
      },
    ];

    return (
      <div style={{ display: 'flex', justifyContent: 'center', width: '700px' }}>
        <Stepper
          model={interactiveItems}
          activeIndex={activeIndex}
          onSelect={(e) => setActiveIndex(e.index)}
          readOnly={false}
          variant="square-icon-center"
        />
      </div>
    );
  };
  const StepperSquareIconCenter = wrappedWithTheme(<StepperSquareIconCenterVariant data-testid={testId} />);
  test('is rendered with square-icon-center variant', () => {
    render(<StepperSquareIconCenter />);
    expect(screen.getByTestId('epo-step')).toMatchSnapshot();
  });
});
