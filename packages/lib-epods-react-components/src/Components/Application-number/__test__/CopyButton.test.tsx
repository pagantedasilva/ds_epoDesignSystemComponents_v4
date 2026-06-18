import { cleanup, createEvent, fireEvent, render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { CopyButton } from '../components/CopyButton';
import { CopyButtonProps } from '../types';

const baseProps: CopyButtonProps = {
  value: 'PCT 1234 567 89',
  tooltipText: 'Copy',
  tooltipPlacement: 'top',
  buttonClassName: 'epo-copy-btn',
  testId: 'copy-btn',
  dataEpo: 'epo-copy-button-test',
  onKeyUp: jest.fn(),
};

const renderButton = (props: Partial<CopyButtonProps> = {}) => {
  const Wrapped = wrappedWithTheme(<CopyButton {...baseProps} {...props} />);
  return render(<Wrapped />);
};

describe('CopyButton', () => {
  beforeEach(() => jest.clearAllMocks());

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test('has no a11y violations', async () => {
    const { container } = renderButton();
    expect(await axe(container)).toHaveNoViolations();
  });

  test('renders value text and data attributes', () => {
    const { getByTestId } = renderButton();
    const btn = getByTestId('copy-btn');
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveTextContent('PCT 1234 567 89');
    expect(btn).toHaveAttribute('data-epo', 'epo-copy-button-test');
  });

  test('renders lines wrapper when withLines is true', () => {
    const { container } = renderButton({ withLines: true, linesClassName: 'epo-lines' });
    expect(container.querySelector('.epo-lines')).toBeInTheDocument();
  });

  test('does not render lines wrapper when withLines is false', () => {
    const { container } = renderButton({ withLines: false, linesClassName: 'epo-lines' });
    expect(container.querySelector('.epo-lines')).not.toBeInTheDocument();
  });

  test('spreads extraProps onto the button element', () => {
    const { getByTestId } = renderButton({ extraProps: { 'aria-label': 'Copy number' } });
    expect(getByTestId('copy-btn')).toHaveAttribute('aria-label', 'Copy number');
  });

  test('calls onCopy when button is clicked', () => {
    const onCopy = jest.fn();
    const { getByTestId } = renderButton({ onCopy });
    fireEvent.click(getByTestId('copy-btn'));
    expect(onCopy).toHaveBeenCalledTimes(1);
  });

  test('does not attach onClick when onCopy is not provided', () => {
    // No onCopy — clicking must not throw and no handler fires
    const { getByTestId } = renderButton({ onCopy: undefined });
    expect(() => fireEvent.click(getByTestId('copy-btn'))).not.toThrow();
  });

  test('calls onKeyUp handler when a key is released', () => {
    const onKeyUp = jest.fn();
    const { getByTestId } = renderButton({ onKeyUp });
    fireEvent.keyUp(getByTestId('copy-btn'), { key: 'Enter' });
    expect(onKeyUp).toHaveBeenCalledTimes(1);
  });

  test.each([' ', 'Enter'])(
    'calls e.preventDefault() on keyDown for "%s" to suppress native click synthesis',
    (key) => {
      const { getByTestId } = renderButton();
      const btn = getByTestId('copy-btn');

      const event = createEvent.keyDown(btn, { key });
      event.preventDefault = jest.fn();
      fireEvent(btn, event);

      expect(event.preventDefault).toHaveBeenCalledTimes(1);
    }
  );

  test.each(['a', 'Tab', 'Escape', 'ArrowDown'])('does NOT call e.preventDefault() on keyDown for "%s"', (key) => {
    const { getByTestId } = renderButton();
    const btn = getByTestId('copy-btn');

    const event = createEvent.keyDown(btn, { key });
    event.preventDefault = jest.fn();
    fireEvent(btn, event);

    expect(event.preventDefault).not.toHaveBeenCalled();
  });

  test('onCopy is not called on Enter keyDown (copy fires only on keyUp)', () => {
    const onCopy = jest.fn();
    const { getByTestId } = renderButton({ onCopy });
    fireEvent.keyDown(getByTestId('copy-btn'), { key: 'Enter' });
    expect(onCopy).not.toHaveBeenCalled();
  });

  test('onCopy is not called on Space keyDown (copy fires only on keyUp)', () => {
    const onCopy = jest.fn();
    const { getByTestId } = renderButton({ onCopy });
    fireEvent.keyDown(getByTestId('copy-btn'), { key: ' ' });
    expect(onCopy).not.toHaveBeenCalled();
  });
});
