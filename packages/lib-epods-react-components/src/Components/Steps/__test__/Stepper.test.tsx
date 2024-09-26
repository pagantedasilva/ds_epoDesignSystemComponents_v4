import { cleanup, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Steps } from '../../Steps';

describe('Steps Component', () => {
  const testId = 'epo-step';

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  const StepsDotVariant = (props: any) => {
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
        <Steps
          model={interactiveItems}
          activeIndex={activeIndex}
          onSelect={(e) => setActiveIndex(e.index)}
          readOnly={false}
          variant="decorated-circle"
        />
      </div>
    );
  };
  const StepsWithDotTheme = wrappedWithTheme(<StepsDotVariant data-testid={testId} />);

  xtest('has no a11y errors', async () => {
    const { container } = render(<StepsWithDotTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered with dot variant', () => {
    render(<StepsWithDotTheme />);
    expect(screen.getByTestId('epo-step')).toMatchSnapshot();
  });

  const StepsCircleNumberVariant = (props: any) => {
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
        <Steps
          model={interactiveItems}
          activeIndex={activeIndex}
          onSelect={(e) => setActiveIndex(e.index)}
          readOnly={false}
          variant="decorated-circle"
        />
      </div>
    );
  };
  const StepsWithCircleNumber = wrappedWithTheme(<StepsCircleNumberVariant data-testid={testId} />);
  test('is rendered with decorated-circle variant', () => {
    render(<StepsWithCircleNumber />);
    expect(screen.getByTestId('epo-step')).toMatchSnapshot();
  });

  const StepsSquareNumberVariant = (props: any) => {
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
        <Steps
          model={interactiveItems}
          activeIndex={activeIndex}
          onSelect={(e) => setActiveIndex(e.index)}
          readOnly={false}
          variant="decorated-square"
        />
      </div>
    );
  };
  const StepsWithSquareNumber = wrappedWithTheme(<StepsSquareNumberVariant data-testid={testId} />);
  test('is rendered with decorated-square variant', () => {
    render(<StepsWithSquareNumber />);
    expect(screen.getByTestId('epo-step')).toMatchSnapshot();
  });

  const StepsSquareIconVariant = (props: any) => {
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
        <Steps
          model={interactiveItems}
          activeIndex={activeIndex}
          onSelect={(e) => setActiveIndex(e.index)}
          readOnly={false}
          variant="decorated-square"
        />
      </div>
    );
  };
  const StepsWithSquareIcon = wrappedWithTheme(<StepsSquareIconVariant data-testid={testId} />);
  test('is rendered with decorated-square variant', () => {
    render(<StepsWithSquareIcon />);
    expect(screen.getByTestId('epo-step')).toMatchSnapshot();
  });

  const StepsSquareIconCenterVariant = (props: any) => {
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
        <Steps
          model={interactiveItems}
          activeIndex={activeIndex}
          onSelect={(e) => setActiveIndex(e.index)}
          readOnly={false}
          variant="decorated-square"
        />
      </div>
    );
  };
  const StepsSquareIconCenter = wrappedWithTheme(<StepsSquareIconCenterVariant data-testid={testId} />);
  test('is rendered with decorated-square variant', () => {
    render(<StepsSquareIconCenter />);
    expect(screen.getByTestId('epo-step')).toMatchSnapshot();
  });
});
