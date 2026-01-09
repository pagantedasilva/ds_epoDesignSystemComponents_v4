import React, { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { CorporateHeaderLogoSection, CorporateHeaderHamburgerButton, CorporateHeader } from '../index';

jest.mock('../Contexts/Functional', () => {
  const React = require('react');
  const Context = React.createContext({ isScrolled: false });
  return {
    CorporateHeaderFunctionalContext: Context,
    CorporateHeaderFunctionalProvider: ({ children }: any) => children,
  };
});

describe('CorporateHeader', () => {
  test('renders without crashing', () => {
    render(<CorporateHeader />);
    expect(screen.getByRole('navigation')).toBeInTheDocument();
  });

  test('renders children', () => {
    render(
      <CorporateHeader>
        <div data-testid="child">Hello</div>
      </CorporateHeader>
    );
    expect(screen.getByTestId('child')).toBeInTheDocument();
  });

  test('forwarded ref works', () => {
    const ref = createRef<HTMLElement>();
    render(<CorporateHeader ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLElement);
  });

  test('renders subcomponents', () => {
    render(
      <CorporateHeader>
        <CorporateHeaderLogoSection data-testid="logo-section" />
        <CorporateHeaderHamburgerButton data-testid="hamburger-button" onClick={() => {}} ariaLabel="test" />
      </CorporateHeader>
    );
    expect(screen.getByTestId('logo-section')).toBeInTheDocument();
    // expect(screen.getByTestId('hamburger-button')).toBeInTheDocument(); ?
  });
});
