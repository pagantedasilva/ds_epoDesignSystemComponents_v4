import { cleanup, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { Dialog } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Dialog component', () => {
  const DialogWithThemeDefault = wrappedWithTheme(
    <Dialog size="default" isOpen data-testid="epo-dialog" header="Test header">
      <p>Dialog body text</p>
    </Dialog>
  );

  afterEach(cleanup);
  expect.extend(toHaveNoViolations);

  xtest('has no a11y errors', async () => {
    const { container } = render(<DialogWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    const { getByTestId } = render(<DialogWithThemeDefault />);
    expect(getByTestId('epo-dialog')).toMatchSnapshot();
  });

  test('is rendered with size compact', () => {
    const DialogWithTheme = wrappedWithTheme(
      <>
        <Dialog icon="chat" size="compact" isOpen data-testid="epo-dialog" header="Test header">
          <p>Dialog body text</p>
        </Dialog>
      </>
    );
    render(<DialogWithTheme />);
    expect(screen.getByText('Test header')).toBeInTheDocument();
  });

  test('is opened', () => {
    const DialogWithTheme = wrappedWithTheme(
      <Dialog icon="chat" size="default" isOpen data-testid="epo-dialog" header="Test header">
        <p>Dialog body text</p>
      </Dialog>
    );
    render(<DialogWithTheme />);
    expect(screen.getByText('Dialog body text')).toBeInTheDocument();
  });

  test('is rendered with clear base icon', () => {
    const { container } = render(<DialogWithThemeDefault />);
    expect(container.querySelector('.icon-close')).toBeInTheDocument();
  });
});
