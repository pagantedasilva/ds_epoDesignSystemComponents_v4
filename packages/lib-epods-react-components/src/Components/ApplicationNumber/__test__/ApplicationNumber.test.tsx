import React from 'react';
import { render, screen } from "@testing-library/react";

import { wrappedWithTheme } from '../../../Utilities/test/test-utils';
import { ApplicationNumber } from '../';

describe('ApplicationNumber component', () => {
  test('is rendered', () => {
    const ApplicationNumberWithTheme = wrappedWithTheme(<ApplicationNumber
      phase='search'
      data-epo="epo-application-number"
      number="PCT 123 456 78"
    />);
    render(<ApplicationNumberWithTheme />);

    expect(screen.getByText('S')).toBeInTheDocument();
    expect(screen.getByText('PCT 123 456 78')).toBeInTheDocument();
    expect(screen.getByText('EN')).toBeInTheDocument();
  })

  test('is rendered from appeal phase', () => {
    const ApplicationNumberWithTheme = wrappedWithTheme(<ApplicationNumber
      phase='appeal'
      data-epo="epo-application-number"
      number="FA 1234 567 89"
      language="FR"
    />);
    render(<ApplicationNumberWithTheme />);

    expect(screen.getByText('A')).toBeInTheDocument();
    expect(screen.getByText('FA 1234 567 89')).toBeInTheDocument();
    expect(screen.getByText('FR')).toBeInTheDocument();
  })

  test('is rendered without phase', () => {
    const ApplicationNumberWithTheme = wrappedWithTheme(<ApplicationNumber
      data-epo="epo-application-number"
      number="FA 1234 567 89"
      language="FR"
    />);
    render(<ApplicationNumberWithTheme />);

    expect(screen.queryByText('A')).not.toBeInTheDocument();
    expect(screen.getByText('FA 1234 567 89')).toBeInTheDocument();
    expect(screen.getByText('FR')).toBeInTheDocument();
  })
})
