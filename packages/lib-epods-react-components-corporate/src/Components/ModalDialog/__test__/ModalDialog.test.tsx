import { cleanup, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';

import { ModalDialog } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('ModalDialog component', () => {
  const DialogWithThemeDefault = wrappedWithTheme(
    <ModalDialog size="large" isOpen data-testid="epo-dialog" header="Test header">
      <p>Dialog body text</p>
    </ModalDialog>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test.skip('has no a11y errors', async () => {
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
        <ModalDialog icon="chat" size="small" isOpen data-testid="epo-dialog" header="Test header">
          <p>Dialog body text</p>
        </ModalDialog>
      </>
    );
    render(<DialogWithTheme />);
    expect(screen.getByText('Test header')).toBeInTheDocument();
  });

  test('is opened', () => {
    const DialogWithTheme = wrappedWithTheme(
      <ModalDialog icon="chat" size="large" isOpen data-testid="epo-dialog" header="Test header">
        <p>ModalDialog body text</p>
      </ModalDialog>
    );
    render(<DialogWithTheme />);
    expect(screen.getByText('ModalDialog body text')).toBeInTheDocument();
  });

  test('is rendered with clear base icon', () => {
    const { container } = render(<DialogWithThemeDefault />);
    expect(container.querySelector('.icon-close')).toBeInTheDocument();
  });
});
