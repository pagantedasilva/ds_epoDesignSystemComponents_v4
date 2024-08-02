import React from 'react';
import { render, screen, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ApplicationNumber } from '../';
import { isPhaseValid, phaseChar } from '../utils';
import userEvent from '@testing-library/user-event';

describe('ApplicationNumber component', () => {
  const ApplicationNumberWithThemeDefault = wrappedWithTheme(
    <ApplicationNumber phase="search" data-epo="epo-application-number" number="PCT 123 456 78" procedureType="PCT" />
  );

  afterEach(cleanup);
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
});
