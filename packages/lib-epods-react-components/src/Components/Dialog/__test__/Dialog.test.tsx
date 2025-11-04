import React from 'react';
import { render, screen, cleanup, fireEvent } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

import { Dialog } from '..';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { HeaderProps } from '../../Header';

describe('Dialog component', () => {
  const DialogWithThemeDefault = wrappedWithTheme(
    <Dialog kind="neutral" isOpen data-testid="epo-dialog" header="Test header">
      <p>Dialog body text</p>
    </Dialog>
  );

  afterEach(cleanup);

  expect.extend(toHaveNoViolations);

  test.skip('has no a11y errors', async () => {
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

  test("header's icon is not displayed", () => {
    const DialogWithTheme = wrappedWithTheme(
      <Dialog icon="chat" kind="neutral" isOpen data-testid="epo-dialog" displayHeaderIcon={false} header="Test header">
        <p>Dialog body text</p>
      </Dialog>
    );
    const { container } = render(<DialogWithTheme />);

    expect(container.querySelector('.icon-chat_bubble')).not.toBeInTheDocument();
  });

  test('applies headerProps to the DialogHeader component', () => {
    const DialogWithTheme = wrappedWithTheme(
      <Dialog
        icon="chat"
        kind="neutral"
        isOpen
        data-testid="epo-dialog"
        header={<div>Test header</div>}
        headerProps={{
          $style: {
            color: 'red',
          },
          ...({ 'data-testid': 'dialog-header' } as HeaderProps),
        }}
      >
        <p>Dialog body text</p>
      </Dialog>
    );

    render(<DialogWithTheme />);

    const header = screen.getByTestId('dialog-header');
    const headerStyle = window.getComputedStyle(header);
    const headerColor = headerStyle.getPropertyValue('color');

    expect(header).toBeInTheDocument();

    expect(headerColor).toBe('red');
  });

  test('contains draggable div', () => {
    const DialogWithTheme = wrappedWithTheme(
      <Dialog
        icon="chat"
        kind="neutral"
        isOpen
        data-testid="epo-dialog"
        isDraggable={true}
        header={<div>Test header</div>}
      >
        <p>Dialog body text</p>
      </Dialog>
    );
    render(<DialogWithTheme />);
    const draggableElement = screen.getByTestId('draggable-dialog');
    expect(draggableElement).toBeInTheDocument();
  });

  test('disables the modal functionality', () => {
    const DialogWithTheme = wrappedWithTheme(
      <>
        <button data-testid="background-button">Background Button</button>
        <Dialog icon="chat" kind="neutral" isOpen data-testid="epo-dialog" header="Test header" isModal={false}>
          <p>Dialog body text</p>
        </Dialog>
      </>
    );

    render(<DialogWithTheme />);

    const dialogElement = screen.getByTestId('epo-dialog');
    const backgroundButton = screen.getByTestId('background-button');

    expect(dialogElement.getAttribute('aria-modal')).toBeNull();

    backgroundButton.focus();
    expect(document.activeElement).toBe(backgroundButton);

    fireEvent.click(backgroundButton);
    expect(dialogElement).toBeInTheDocument();
  });
});
