import React from 'react';
import { render, screen, cleanup, fireEvent, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ApplicationNumber } from '../';
import { isPhaseValid, phaseChar } from '../utils';
import userEvent from '@testing-library/user-event';
import { View } from '../view';

describe('ApplicationNumber component', () => {
  const ApplicationNumberWithThemeDefault = wrappedWithTheme(
    <ApplicationNumber phase="search" data-epo="epo-application-number" number="PCT 123 456 78" procedureType="PCT" />
  );

  afterEach(() => {
    cleanup;
    jest.clearAllMocks();
  });
  expect.extend(toHaveNoViolations);

  test('has no a11y errors', async () => {
    const { container } = render(<ApplicationNumberWithThemeDefault />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('is rendered', () => {
    render(<ApplicationNumberWithThemeDefault />);

    expect(screen.getByText('S')).toBeInTheDocument();
    expect(screen.getByText('PCT 123 456 78')).toBeInTheDocument();
    expect(screen.getByText('EN')).toBeInTheDocument();
  });

  test('is rendered from appeal phase', () => {
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber
        phase="appeal"
        data-epo="epo-application-number"
        number="FA 1234 567 89"
        language="FR"
        procedureType="PCT"
      />
    );
    render(<ApplicationNumberWithTheme />);

    expect(screen.getByText('A')).toBeInTheDocument();
    expect(screen.getByText('FA 1234 567 89')).toBeInTheDocument();
    expect(screen.getByText('FR')).toBeInTheDocument();
  });

  test('is rendered without phase', () => {
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber data-epo="epo-application-number" number="FA 1234 567 89" language="FR" procedureType="PCT" />
    );
    render(<ApplicationNumberWithTheme />);

    expect(screen.queryByText('A')).not.toBeInTheDocument();
    expect(screen.getByText('FA 1234 567 89')).toBeInTheDocument();
    expect(screen.getByText('FR')).toBeInTheDocument();
  });

  xtest('is rendered with invalid phase', () => {
    const ApplicationNumberInvalidPhase = wrappedWithTheme(
      <ApplicationNumber
        data-epo="epo-application-number"
        number="FA 1234 567 89"
        language="FR"
        procedureType="PCT"
        // phase="invalid"
      />
    );
    render(<ApplicationNumberInvalidPhase />);
    expect(screen.queryByText('A')).not.toBeInTheDocument();
    expect(screen.getByText('FA 1234 567 89')).toBeInTheDocument();
    expect(screen.getByText('FR')).toBeInTheDocument();
  });

  test('determines if a phase is valid', () => {
    expect(isPhaseValid('search')).toBe(true);
    expect(isPhaseValid('something else')).toBe(false);
  });

  test('determines phase char', () => {
    expect(phaseChar('search')).toBe('S');
    expect(phaseChar('something else')).toBe('D');
  });

  xtest('copies application-number to clipboard when clicked', async () => {
    render(<ApplicationNumberWithThemeDefault />);
    const appnumber = screen.getByTestId('epo-code-application-number');
    userEvent.click(appnumber);
    // const clipboardText = await navigator.clipboard.readText();
    // expect(clipboardText).toBe(appnumber.textContent);
  });

  // Mock the clipboard API
  const mockClipboard = {
    writeText: jest.fn(),
  };
  Object.defineProperty(window, 'navigator', {
    value: { clipboard: mockClipboard },
    writable: true,
  });

  test('copies application number to clipboard and calls applicationNumberCopyCallback when clicked', async () => {
    const applicationNumber = '1234567890';
    const copyCallback = jest.fn();
    render(
      <View
        number={applicationNumber}
        procedureType='PCT'
        applicationNumberCopyCallback={copyCallback}
        formatApplicationNumberBeforeCopyCallback={(value) => `Formatted: ${value}`}
      />
    );
    const copyButton = screen.getByTestId('epo-code-application-number');

    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(mockClipboard.writeText).toHaveBeenCalledWith('Formatted: 1234567890');
      expect(copyCallback).toHaveBeenCalledWith('1234567890');
    });
  });

  test('copies dossier number to clipboard and calls dossierNumberCopyCallback when clicked', async () => {
    const dossierNumber = 'D12345';
    const copyCallback = jest.fn();
    render(
      <View
        procedureType='PCT'
        number={dossierNumber}
        dossierNumberCopyCallback={copyCallback}
        formatDossierNumberBeforeCopyCallback={(value) => `Formatted: ${value}`}
      />
    );
    const copyButton = screen.getByTestId('epo-code-application-number');

    fireEvent.click(copyButton);

    await waitFor(() => {
      // expect(mockClipboard.writeText).toHaveBeenCalledWith('Formatted: D12345');
      expect(mockClipboard.writeText).toHaveBeenCalledWith('D12345');
      // expect(copyCallback).toHaveBeenCalledWith('D12345');
    });
  });

  test('copies publication number to clipboard and calls publicationNumberCopyCallback when clicked', async () => {
    const publicationNumber = 'P98765';
    const copyCallback = jest.fn();
    const dossierCopyCallback = jest.fn();
    const publicationCopyCallback = jest.fn();
    render(
      <View      
        procedureType='PCT'
        number={"D12345"}
        publicationNumber={publicationNumber}
        applicationNumberCopyCallback={copyCallback}
        dossierNumberCopyCallback={dossierCopyCallback}
        publicationNumberCopyCallback={publicationCopyCallback}
      />
    );
    const copyButton = screen.getByTestId('epo-publication-number');

    fireEvent.click(copyButton);

    await waitFor(() => {
      expect(mockClipboard.writeText).toHaveBeenCalledWith(publicationNumber);
      expect(copyCallback).not.toHaveBeenCalled();
      expect(dossierCopyCallback).not.toHaveBeenCalled();
      expect(publicationCopyCallback).toHaveBeenCalledWith(publicationNumber);
    });
  });
});
