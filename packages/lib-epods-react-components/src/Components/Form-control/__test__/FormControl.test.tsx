import { render, cleanup, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { FormControl, FormControlFieldset } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { Checkbox } from '../../Checkbox';
import { Input } from '../../Input';
import { background } from '@storybook/theming';

describe('FormControl component', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const FromControlWithTheme = wrappedWithTheme(
      <FormControl label="Form control label" caption="Optional caption" className="test" isCaptionOverlay>
        <Input aria-label="Input label" id="hello-input" />
      </FormControl>
    );
    const { container } = render(<FromControlWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('has error state', async () => {
    const FromControlWithTheme = wrappedWithTheme(
      <FormControl label="Form control label" caption="Optional caption" className="test" required error>
        <Input aria-label="Input label" id="hello-input" />
      </FormControl>
    );
    render(<FromControlWithTheme />);
    const errorIcon = screen.getByTestId('FeedbackErrorIcon');
    expect(errorIcon).toBeInTheDocument();
  });

  test('has warning state', async () => {
    const FromControlWithTheme = wrappedWithTheme(
      <FormControl label="Form control label" caption="Optional caption" className="test" required warning>
        <Input aria-label="Input label" id="hello-input" />
      </FormControl>
    );
    render(<FromControlWithTheme />);
    const warningIcon = screen.getByTestId('WarningIcon');
    expect(warningIcon).toBeInTheDocument();
  });

  test('has positive state', async () => {
    const FromControlWithTheme = wrappedWithTheme(
      <FormControl label="Form control label" caption="Optional caption" className="test" positive>
        <Input aria-label="Input label" id="hello-input" />
      </FormControl>
    );
    render(<FromControlWithTheme />);
    const errorIcon = screen.queryByTestId('FeedbackErrorIcon');
    const warningIcon = screen.queryByTestId('WarningIcon');
    expect(errorIcon).not.toBeInTheDocument();
    expect(warningIcon).not.toBeInTheDocument();
  });
});

describe('FormControlFieldset component', () => {
  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  const setValueFirst = jest.fn();
  const setValueSecond = jest.fn();
  const setValueThird = jest.fn();
  const valueFirst = false;
  const valueSecond = true;
  const valueThird = false;

  test('has no a11y errors', async () => {
    const FormControlFieldsetWithTheme = wrappedWithTheme(
      <FormControlFieldset
        label="Default:"
        caption="Caption group"
        className="h-100 ml-xs"
        overrides={{ Label: { style: { background: 'red' } } }}
      >
        <>
          <div className="w-100">
            <Checkbox
              aria-label="Checkbox label"
              checked={valueFirst}
              onChange={(e: any) => setValueFirst(e.target.checked)}
            >
              {'Long checkbox item label'}
            </Checkbox>
          </div>
          <div className="w-100">
            <Checkbox
              aria-label="Checkbox label"
              className="mt-xs"
              checked={valueSecond}
              onChange={(e: any) => setValueSecond(e.target.checked)}
            >
              {'Checkbox label'}
            </Checkbox>
          </div>
          <div className="w-100">
            <Checkbox
              className="mt-xs"
              aria-label="Checkbox label"
              description={'Checkbox label'}
              isIndeterminate
              checked={valueThird}
              onChange={(e: any) => setValueThird(e.target.checked)}
            >
              {'Short label'}
            </Checkbox>
          </div>
        </>
      </FormControlFieldset>
    );
    const { container } = render(<FormControlFieldsetWithTheme />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', async () => {
    const FormControlFieldsetWithTheme = wrappedWithTheme(
      <FormControlFieldset label="Default:" caption="Caption group" className="h-100 ml-xs">
        <>
          <div className="w-100">
            <Checkbox
              aria-label="Checkbox label"
              checked={valueFirst}
              onChange={(e: any) => setValueFirst(e.target.checked)}
            >
              {'Long checkbox item label'}
            </Checkbox>
          </div>
          <div className="w-100">
            <Checkbox
              aria-label="Checkbox label"
              className="mt-xs"
              checked={valueSecond}
              onChange={(e: any) => setValueSecond(e.target.checked)}
            >
              {'Checkbox label'}
            </Checkbox>
          </div>
          <div className="w-100">
            <Checkbox
              className="mt-xs"
              aria-label="Checkbox label"
              description={'Checkbox label'}
              isIndeterminate
              checked={valueThird}
              onChange={(e: any) => setValueThird(e.target.checked)}
            >
              {'Short label'}
            </Checkbox>
          </div>
        </>
      </FormControlFieldset>
    );
    const { container } = render(<FormControlFieldsetWithTheme />);
    expect(container).toBeInTheDocument();
  });
});
