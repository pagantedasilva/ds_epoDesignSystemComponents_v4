import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Dialog } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Dialog component', () => {
  const DialogWithThemeDefault = wrappedWithTheme(
    <Dialog kind="neutral" isOpen data-testid="epo-dialog" header="Test header">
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

  test('is rendered with positive', () => {
    const DialogWithTheme = wrappedWithTheme(
      <>
        <Dialog icon="chat" kind="positive" isOpen data-testid="epo-dialog" header="Test header">
          <p>Dialog body text</p>
        </Dialog>
      </>
    );
    render(<DialogWithTheme />);
    expect(screen.getByText('Test header')).toBeInTheDocument();
  });

  test('is opened', () => {
    const DialogWithTheme = wrappedWithTheme(
      <Dialog icon="chat" kind="neutral" isOpen data-testid="epo-dialog" header="Test header">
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
