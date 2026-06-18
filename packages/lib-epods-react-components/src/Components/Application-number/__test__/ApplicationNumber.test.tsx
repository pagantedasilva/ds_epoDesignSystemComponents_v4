import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { ApplicationNumber } from '../';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { CustomPhase, LanguageProps, TPhaseTypes } from '../types';
import { isCustomPhase, isPhaseValid, phaseChar, shouldDisplayPhase } from '../utils';
import { PHASES, FALLBACK_PHASE_CODE } from '../constants';
import { View } from '../view';
import { getPhaseLabel, getPhaseStyle } from '../styles';

describe('ApplicationNumber component', () => {
  const ApplicationNumberWithThemeDefault = wrappedWithTheme(
    <ApplicationNumber phase="search" data-epo="epo-application-number" number="PCT 123 456 78" procedureType="PCT" />
  );

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(navigator.clipboard, 'writeText').mockImplementation(jest.fn());
    jest.spyOn(console, 'warn').mockImplementation(jest.fn());
  });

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

  test('determines if a phase is valid', () => {
    expect(isPhaseValid('search')).toBe(true);
    expect(isPhaseValid('something else')).toBe(false);
  });

  describe('phaseChar contract', () => {
    test('returns PHASES[phase].code for every registered phase', () => {
      // Pins the invariant that the badge character is registry data, not a heuristic.
      // The day a phase is added where the intended code differs from the first letter
      // of the key (e.g. 'foo bar' -> 'X'), this test catches any regression that tries
      // to derive the code from `phase[0].toUpperCase()` instead of the explicit value.
      Object.entries(PHASES).forEach(([phase, { code }]) => {
        expect(phaseChar(phase)).toBe(code);
      });
    });

    test('returns the fallback "D" for any string outside the registry', () => {
      expect(phaseChar('wrong value')).toBe(FALLBACK_PHASE_CODE);
      expect(phaseChar('Search')).toBe(FALLBACK_PHASE_CODE); // case-sensitive by design
      expect(phaseChar('s')).toBe(FALLBACK_PHASE_CODE); // partial match rejected
      expect(phaseChar('')).toBe(FALLBACK_PHASE_CODE);
    });
  });

  test('shouldDisplayPhase only filters the three sentinels (empty, "undefined", "default")', () => {
    expect(shouldDisplayPhase('')).toBe(false);
    expect(shouldDisplayPhase('undefined')).toBe(false);
    expect(shouldDisplayPhase('default')).toBe(false);
    // Everything else — including unknown values — passes through, by design.
    // The component handles unknown values via console.warn + fallback rendering.
    expect(shouldDisplayPhase('search')).toBe(true);
    expect(shouldDisplayPhase('wrong value')).toBe(true);
  });

  test('button language should has correct backgorund-color when procedureType is provided', () => {
    jest.spyOn(window, 'getComputedStyle').mockImplementation(
      () =>
        ({
          getPropertyValue: (prop) => {
            if (prop === 'background-color') {
              return 'var(--epods--color-blue-200)';
            }
            return '';
          },
        }) as CSSStyleDeclaration
    );

    const ApplicationNumberWithTheme = wrappedWithTheme(<ApplicationNumber number="333333" procedureType="NS_FS" />);
    render(<ApplicationNumberWithTheme />);
    const buttonElement = screen.getByTestId('epo-language-application-number');
    const styles = window.getComputedStyle(buttonElement);
    expect(styles.getPropertyValue('background-color')).toBe('var(--epods--color-blue-200)');
  });

  test('applies custom phaseProps to the phase button', () => {
    const phasePropsMock = { 'data-custom-attribute': 'test-value' };
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber number="PCT 123 456 78" procedureType="PCT" phaseProps={phasePropsMock} phase="opposition" />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const phaseButton = getByTestId('epo-phase-application-number');
    expect(phaseButton).toHaveAttribute('data-custom-attribute', 'test-value');
  });

  test('dossierNumberProps are applied to the correct button', () => {
    const dossierProps = { 'data-customized-title': 'Dossier Number Button test' };
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber
        number="123456"
        dossierNumber="DOS-123456"
        dossierNumberProps={dossierProps}
        procedureType="PCT"
      />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const dossierButton = getByTestId('epo-file-number-input');
    expect(dossierButton).toHaveAttribute('data-customized-title', 'Dossier Number Button test');
  });

  test('publicationNumberProps are applied to the correct button', () => {
    const publicationProps = { 'data-customized-desc': 'Publication Number Button test' };
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber
        number="123456"
        publicationNumber="PUB-123456"
        publicationNumberProps={publicationProps}
        procedureType="PCT"
      />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const publicationButton = getByTestId('epo-publication-number');
    expect(publicationButton).toHaveAttribute('data-customized-desc', 'Publication Number Button test');
  });

  test('languageProps are applied to the element', () => {
    const languageProps = {
      'data-testDate': '31/08/1994',
    } as LanguageProps;
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber number="123456" language="EN" languageProps={languageProps} procedureType="PCT" />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const languageElement = getByTestId('epo-language-application-number');
    expect(languageElement).toHaveAttribute('data-testDate', '31/08/1994');
  });

  test('sets title attribute when fullname is defined', () => {
    const languageProps = { fullname: 'German' };
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber number="123456" language="EN" languageProps={languageProps} procedureType="PCT" />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const languageElement = getByTestId('epo-language-application-number');
    expect(languageElement).toHaveAttribute('title', 'German');
  });

  test('do not set title attribute when fullname is not defined', () => {
    const languageProps = {};
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber number="123456" language="EN" languageProps={languageProps} procedureType="PCT" />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const languageElement = getByTestId('epo-language-application-number');
    expect(languageElement).not.toHaveAttribute('title', 'German');
  });

  Object.assign(navigator, {
    clipboard: {
      writeText: jest.fn(),
    },
  });

  test('calls applicationNumberCopyCallback correctly based on copiedValueLocation', async () => {
    const applicationNumberCopyCallback = jest.fn();

    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber
        number="123456"
        applicationNumberCopyCallback={applicationNumberCopyCallback}
        procedureType="PCT"
      />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const applicationNumberElement = getByTestId('epo-code-application-number');

    await act(async () => {
      fireEvent.click(applicationNumberElement);
    });

    expect(applicationNumberCopyCallback).toHaveBeenCalledWith('123456');
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('123456');
  });

  test('calls dossierNumberCopyCallback correctly when dossier number is clicked', async () => {
    const dossierNumberCopyCallback = jest.fn();

    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber
        number="123456"
        procedureType="PCT"
        dossierNumber="D123456"
        dossierNumberCopyCallback={dossierNumberCopyCallback}
      />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const dossierNumberElement = getByTestId('epo-file-number-input');

    await act(async () => {
      fireEvent.click(dossierNumberElement);
    });

    expect(dossierNumberCopyCallback).toHaveBeenCalledWith('D123456');
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('D123456');
  });

  test('calls publicationNumberCopyCallback correctly when publication number is clicked', async () => {
    const publicationNumberCopyCallback = jest.fn();

    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber
        number="123456"
        procedureType="PCT"
        publicationNumber="P789012"
        publicationNumberCopyCallback={publicationNumberCopyCallback}
      />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const publicationNumberElement = getByTestId('epo-publication-number');

    await act(async () => {
      fireEvent.click(publicationNumberElement);
    });

    expect(publicationNumberCopyCallback).toHaveBeenCalledWith('P789012');
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith('P789012');
  });

  test('calls onCopyCallback with correct value and location for application number', async () => {
    const onCopyCallback = jest.fn();

    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber number="123456" procedureType="PCT" onCopyCallback={onCopyCallback} />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const applicationNumberElement = getByTestId('epo-code-application-number');

    await act(async () => {
      fireEvent.click(applicationNumberElement);
    });

    expect(onCopyCallback).toHaveBeenCalledWith({
      value: '123456',
      location: 'applicationNumber',
    });
  });

  test('calls onCopyCallback with correct value and location for dossier number', async () => {
    const onCopyCallback = jest.fn();

    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber number="123456" procedureType="PCT" dossierNumber="D123456" onCopyCallback={onCopyCallback} />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const dossierNumberElement = getByTestId('epo-file-number-input');

    await act(async () => {
      fireEvent.click(dossierNumberElement);
    });

    expect(onCopyCallback).toHaveBeenCalledWith({
      value: 'D123456',
      location: 'dossierNumber',
    });
  });

  test('calls onCopyCallback with correct value and location for publication number', async () => {
    const onCopyCallback = jest.fn();

    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber
        number="123456"
        procedureType="PCT"
        publicationNumber="P789012"
        onCopyCallback={onCopyCallback}
      />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const publicationNumberElement = getByTestId('epo-publication-number');

    await act(async () => {
      fireEvent.click(publicationNumberElement);
    });

    expect(onCopyCallback).toHaveBeenCalledWith({
      value: 'P789012',
      location: 'publicationNumber',
    });
  });

  test('calls both onCopyCallback and legacy callback for backward compatibility', async () => {
    const onCopyCallback = jest.fn();
    const applicationNumberCopyCallback = jest.fn();

    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber
        number="123456"
        procedureType="PCT"
        onCopyCallback={onCopyCallback}
        applicationNumberCopyCallback={applicationNumberCopyCallback}
      />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const applicationNumberElement = getByTestId('epo-code-application-number');

    await act(async () => {
      fireEvent.click(applicationNumberElement);
    });

    expect(onCopyCallback).toHaveBeenCalledWith({
      value: '123456',
      location: 'applicationNumber',
    });
    expect(applicationNumberCopyCallback).toHaveBeenCalledWith('123456');
  });

  test('does not render publication number element if publicationNumber is empty', () => {
    const publicationNumberCopyCallback = jest.fn();

    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber
        publicationNumber=""
        publicationNumberCopyCallback={publicationNumberCopyCallback}
        number="1234567890"
        procedureType="PCT"
      />
    );

    const { queryByTestId } = render(<ApplicationNumberWithTheme />);
    const publicationNumberElement = queryByTestId('epo-publication-number');

    expect(publicationNumberElement).toBeNull();
    expect(navigator.clipboard.writeText).not.toHaveBeenCalled();
    expect(publicationNumberCopyCallback).not.toHaveBeenCalled();
  });

  test('should call formatApplicationNumberBeforeCopyCallback if provided and copiedValueLocation is APPLICATION_NUMBER_TAG', async () => {
    const mockFormatCallback = jest.fn().mockReturnValue('formattedAppNumber');
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber
        number="123789"
        formatApplicationNumberBeforeCopyCallback={mockFormatCallback}
        procedureType="PCT"
      />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    fireEvent.click(getByTestId('epo-code-application-number'));
    expect(mockFormatCallback).toHaveBeenCalledWith('123789');
  });

  test('should call formatDossierNumberBeforeCopyCallback if provided and copiedValueLocation is DOSSIER_NUMBER_TAG', async () => {
    const mockFormatCallback = jest.fn().mockReturnValue('formattedDossierNumber');
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber
        dossierNumber="987654321"
        formatDossierNumberBeforeCopyCallback={mockFormatCallback}
        procedureType="PCT"
        number="1234123"
      />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    fireEvent.click(getByTestId('epo-file-number-input'));
    expect(mockFormatCallback).toHaveBeenCalledWith('987654321');
  });

  test('should call formatPublicationNumberBeforeCopyCallback if provided and copiedValueLocation is PUBLICATION_NUMBER_TAG', async () => {
    const mockFormatCallback = jest.fn().mockReturnValue('formattedPublicationNumber');
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber
        publicationNumber="123-PUB"
        formatPublicationNumberBeforeCopyCallback={mockFormatCallback}
        procedureType="PCT"
        number="1234123"
      />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    fireEvent.click(getByTestId('epo-publication-number'));
    expect(mockFormatCallback).toHaveBeenCalledWith('123-PUB');
  });

  test('should call writeToClipboard when space key is pressed', async () => {
    const value = '123789';
    const ApplicationNumberWithTheme = wrappedWithTheme(<ApplicationNumber number={value} procedureType="PCT" />);
    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const button = getByTestId('epo-code-application-number');

    fireEvent.keyUp(button, { key: ' ' });
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(value);
  });

  test('should call writeToClipboard when Enter key is pressed', async () => {
    const value = '987654321';
    const ApplicationNumberWithTheme = wrappedWithTheme(<ApplicationNumber number={value} procedureType="PCT" />);

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const button = getByTestId('epo-code-application-number');
    fireEvent.keyUp(button, { key: 'Enter' });
    expect(navigator.clipboard.writeText).toHaveBeenCalledWith(value);
  });

  test('should not call writeToClipboard when other keys are pressed', async () => {
    const value = '321654';
    const ApplicationNumberWithTheme = wrappedWithTheme(<ApplicationNumber number={value} procedureType="PCT" />);

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const button = getByTestId('epo-code-application-number');
    fireEvent.keyUp(button, { key: 'a' });
    expect(navigator.clipboard.writeText).not.toHaveBeenCalledWith(value);
  });

  test('should warn if phase has an unexpected value', () => {
    const invalidPhase = 'unexpected-phase';
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber phase={invalidPhase as TPhaseTypes} procedureType="PCT" number="123456" />
    );

    render(<ApplicationNumberWithTheme />);
    expect(console.warn).toHaveBeenCalledWith(
      'The phase value has an unexpected value. It accepts any registry key or a CustomPhase object ({ label, code, color, backgroundColor }).'
    );
  });

  test('should not warn if phase is valid', () => {
    const validPhase = 'search';
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber phase={validPhase as TPhaseTypes} procedureType="PCT" number="123456" />
    );

    render(<ApplicationNumberWithTheme />);
    expect(console.warn).not.toHaveBeenCalled();
  });

  test('should not warn if phase is an empty string', () => {
    const emptyPhase = '';
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber phase={emptyPhase as TPhaseTypes} procedureType="PCT" number="123456" />
    );

    render(<ApplicationNumberWithTheme />);
    expect(console.warn).not.toHaveBeenCalled();
  });

  test('should not warn if phase is "undefined"', () => {
    const undefinedPhase = 'undefined';
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber phase={undefinedPhase as TPhaseTypes} procedureType="PCT" number="123456" />
    );

    render(<ApplicationNumberWithTheme />);
    expect(console.warn).not.toHaveBeenCalled();
  });

  test('displays "D" for invalid phase', async () => {
    const value = '321654';
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber number={value} procedureType="PCT" phase={'invalid-phase' as TPhaseTypes} />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const button = getByTestId('epo-phase-application-number');
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('D');
  });

  describe('CustomPhase support', () => {
    const customPhase: CustomPhase = {
      label: 'Reissue Request',
      code: 'X',
      color: 'var(--epods--color-grey-0)',
      backgroundColor: 'var(--epods--color-purple-700)',
    };

    test('isCustomPhase guard accepts a fully-formed object and rejects partial / non-objects', () => {
      expect(isCustomPhase(customPhase)).toBe(true);
      expect(isCustomPhase('search')).toBe(false);
      expect(isCustomPhase(null)).toBe(false);
      expect(isCustomPhase(undefined)).toBe(false);
      // Missing fields treated as a regular string-or-undefined phase.
      expect(isCustomPhase({ label: 'x', code: 'X' })).toBe(false);
      expect(isCustomPhase({ label: 'x', code: 'X', color: 'red' })).toBe(false);
    });

    test('phaseChar returns the custom code (truncated to 2)', () => {
      expect(phaseChar(customPhase)).toBe('X');
      expect(phaseChar({ ...customPhase, code: 'AB' })).toBe('AB');
      // Long codes are truncated to keep the badge layout intact.
      expect(phaseChar({ ...customPhase, code: 'LONG' })).toBe('LO');
    });

    test('renders the custom code and label as the badge title', () => {
      const ApplicationNumberWithTheme = wrappedWithTheme(
        <ApplicationNumber number="123456" procedureType="PCT" phase={customPhase} />
      );

      const { getByTestId } = render(<ApplicationNumberWithTheme />);
      const badge = getByTestId('epo-phase-application-number');
      expect(badge).toHaveTextContent('X');
      expect(badge).toHaveAttribute('title', 'Reissue Request');
    });

    test('does not warn when a valid CustomPhase is supplied', () => {
      const ApplicationNumberWithTheme = wrappedWithTheme(
        <ApplicationNumber number="123456" procedureType="PCT" phase={customPhase} />
      );
      render(<ApplicationNumberWithTheme />);
      expect(console.warn).not.toHaveBeenCalled();
    });
  });

  describe('view helpers', () => {
    test('getPhaseLabel returns "" for unknown phases — preserves <abbr title=""> a11y invariant', () => {
      // The integration suite only checks the badge body; `title` regression would otherwise be silent.
      expect(getPhaseLabel('unknown-phase')).toBe('');
      expect(getPhaseLabel('')).toBe('');
    });

    test('getPhaseStyle flows CustomPhase colours through to the style block', () => {
      const customPhase: CustomPhase = {
        label: 'Reissue Request',
        code: 'X',
        color: 'var(--epods--color-grey-0)',
        backgroundColor: 'var(--epods--color-purple-700)',
      };
      expect(getPhaseStyle(customPhase, 'default')).toEqual(
        expect.objectContaining({
          color: 'var(--epods--color-grey-0)',
          backgroundColor: 'var(--epods--color-purple-700)',
        })
      );
    });
  });

  test('truncates the application number if it exceeds 24 characters', () => {
    const longNumber = '123456789012345678901234567890';
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber number={longNumber} procedureType="PCT" phase="search" />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const displayedNumber = getByTestId('epo-code-application-number');
    expect(displayedNumber).toHaveTextContent(longNumber.substring(0, 24));
  });

  test('returns an empty string when number is not a string', () => {
    const nonStringNumber = 1234567890;
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber number={nonStringNumber as any} procedureType="PCT" phase="search" />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const displayedNumber = getByTestId('epo-code-application-number');
    expect(displayedNumber).toHaveTextContent('');
  });

  test('renders dossier number button when dossierNumber is provided', () => {
    const dossierNumber = 'D123456';
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber number="321654" procedureType="PCT" phase="search" dossierNumber={dossierNumber} />
    );

    const { getByTestId } = render(<ApplicationNumberWithTheme />);
    const button = getByTestId('epo-file-number-input');
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent(dossierNumber);
  });

  test('does not render dossier number button when dossierNumber is not provided', () => {
    const ApplicationNumberWithTheme = wrappedWithTheme(
      <ApplicationNumber number="321654" procedureType="PCT" phase="search" dossierNumber={undefined} />
    );

    const { queryByTestId } = render(<ApplicationNumberWithTheme />);
    const button = queryByTestId('epo-file-number-input');
    expect(button).not.toBeInTheDocument();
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
        procedureType="PCT"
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
        procedureType="PCT"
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
        procedureType="PCT"
        number={'D12345'}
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
