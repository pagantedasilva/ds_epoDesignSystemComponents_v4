import React, { useState } from 'react';
import { render, fireEvent, screen } from "@testing-library/react";

import { Button, Dialog } from "../";
import { wrappedWithTheme } from "../../../Utilities/test/test-utils";

describe('Dialog component', () => {
  test('is rendered', () => {
    const [isOpen, setIsOpen] = useState(true);
    const DialogWithTheme = wrappedWithTheme(
        <>
            <Button onClick={() => setIsOpen(true)}>Open dialog</Button>
            <Dialog icon="chat" kind="neutral" isOpen={isOpen} data-testid="epo-dialog">
				<p>
					Dialog body text
				</p>
			</Dialog>
        </>
      );

    render(<DialogWithTheme />);
    expect(screen.getByTestId('epo-dialog')).toHaveAttribute('aria-label', 'Dialog overlay');
    expect(screen.getByText('Open dialog')).toBeInTheDocument();
    expect(screen.getByText('Dialog body text')).not.toBeInTheDocument();
  });

  test('is opened', () => {
    const [isOpen, setIsOpen] = useState(true);
    const DialogWithTheme = wrappedWithTheme(
        <>
            <Button onClick={() => setIsOpen(true)} data-testid="epo-dialog-button">Open dialog</Button>
            <Dialog icon="chat" kind="neutral" isOpen={isOpen} data-testid="epo-dialog">
				<p>
					Dialog body text
				</p>
			</Dialog>
        </>
      );

    render(<DialogWithTheme />);
    expect(screen.getByTestId('epo-dialog')).toHaveAttribute('aria-label', 'Dialog overlay');
    expect(screen.getByText('Open dialog')).toBeInTheDocument();
    expect(screen.getByText('Dialog body text')).not.toBeInTheDocument();
    fireEvent.click(screen.getByTestId('epo-panel-button'));
    expect(screen.getByText('Dialog body text')).toBeInTheDocument();
  });
  
})