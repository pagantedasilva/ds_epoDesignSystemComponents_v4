import React from 'react';
import { getByText, render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { RadioGroup } from '../';
import { Radio } from '../../Radio';

describe('Radio-group component', () => {
  const RadioGroupWithThemeDefault = wrappedWithTheme(
    <RadioGroup
      data-testid="epo-radio-group"
      name="option"
      items={[
        { label: 'label 001', value: '1' },
        { label: 'label 002', value: '2', disabled: true },
        {
          label: 'label 003',
          value: '3',
          description:
            'Medium description. Medium description. Medium description. Medium description. Medium description. Medium description. Medium description. Medium description.Medium description. Medium description. Medium description. Medium description. Medium description. Medium description.',
        },
      ]}
    ></RadioGroup>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<RadioGroupWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<RadioGroupWithThemeDefault />);
    const radioGroupTestId = getByTestId('epo-radio-group');

    expect(getByText(radioGroupTestId, 'label 001')).toBeInTheDocument();
    expect(getByText(radioGroupTestId, 'label 002')).toBeInTheDocument();
    expect(getByText(radioGroupTestId, 'label 003')).toBeInTheDocument();
    expect(
      getByText(
        radioGroupTestId,
        'Medium description. Medium description. Medium description. Medium description. Medium description. Medium description. Medium description. Medium description.Medium description. Medium description. Medium description. Medium description. Medium description. Medium description.'
      )
    ).toBeInTheDocument();
  });

  test('is rendered with custom descriptions', () => {
    const RadioGroupWithTheme = wrappedWithTheme(
      <RadioGroup data-testid="epo-radio-group-custom" name="option">
        <Radio value="1" description={'Medium description. Medium description.'}>
          Medium label. Medium label.
        </Radio>

        <Radio value="2" description={'Medium description. Medium description.'}>
          Long label. Very long label. Very very long label.
        </Radio>

        <Radio value="3" description={'Medium description. Medium description.'}>
          <div>Radio label</div>
        </Radio>
      </RadioGroup>
    );
    const { getByTestId } = render(<RadioGroupWithTheme />);
    const radioGroupTestId = getByTestId('epo-radio-group-custom');
    const nodes = screen.queryAllByText('Medium description. Medium description.');

    expect(getByText(radioGroupTestId, 'Medium label. Medium label.')).toBeInTheDocument();
    expect(getByText(radioGroupTestId, 'Long label. Very long label. Very very long label.')).toBeInTheDocument();
    expect(getByText(radioGroupTestId, 'Radio label')).toBeInTheDocument();
    expect(getByText(nodes[0], 'Medium description. Medium description.')).toBeInTheDocument();
    expect(getByText(nodes[1], 'Medium description. Medium description.')).toBeInTheDocument();
    expect(getByText(nodes[2], 'Medium description. Medium description.')).toBeInTheDocument();
  });

  test('propagates the warning state to radios without leaking the prop to the DOM', () => {
    const RadioGroupWithTheme = wrappedWithTheme(
      <RadioGroup
        data-testid="epo-radio-group-warning"
        name="option"
        warning
        items={[
          { label: 'label 001', value: '1' },
          { label: 'label 002', value: '2' },
        ]}
      ></RadioGroup>
    );
    const { getByTestId } = render(<RadioGroupWithTheme />);
    const radioGroupTestId = getByTestId('epo-radio-group-warning');

    expect(getByText(radioGroupTestId, 'label 001')).toBeInTheDocument();
    expect(getByText(radioGroupTestId, 'label 002')).toBeInTheDocument();
    // `warning` is a custom prop and must not be forwarded to the DOM (group root nor inputs)
    expect(radioGroupTestId).not.toHaveAttribute('warning');
    expect(radioGroupTestId.querySelector('input[warning]')).not.toBeInTheDocument();
  });

  test('is rendered with horizontal alignment', () => {
    const RadioGroupWithTheme = wrappedWithTheme(
      <RadioGroup data-testid="epo-radio-group-horizontal" name="option2" align={'horizontal'}>
        <Radio
          value="1"
          description="Medium description. Medium description. "
          className={'w-6-24 ' + { minWidth: '250px' }}
        >
          Medium label. Medium label.
        </Radio>
        <Radio value="2" description="Short Description" className={'w-6-24 ' + { minWidth: '250px' }}>
          Long label. Very long label. Very very long label.
        </Radio>
        <Radio
          value="3"
          className={'w-6-24 ' + { minWidth: '250px' }}
          description="Large description. Large description. Large description"
        >
          Radio label
        </Radio>
        <Radio value="4" className={'w-6-24 ' + { minWidth: '250px' }}>
          Medium label. Medium label.
        </Radio>
        <Radio value="5" className={'w-6-24 ' + { minWidth: '250px' }}>
          Long label. Very long label. Very very long label.
        </Radio>
        <Radio value="6" className={'w-6-24 ' + { minWidth: '250px' }}>
          Radio label
        </Radio>
      </RadioGroup>
    );
    const { getByTestId } = render(<RadioGroupWithTheme />);
    expect(getByTestId('epo-radio-group-horizontal')).toHaveAttribute('align', 'horizontal');
  });
});
