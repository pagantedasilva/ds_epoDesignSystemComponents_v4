import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import React from 'react';

import {
  AcceptButton,
  ButtonSection,
  CheckboxSection,
  Cookies,
  CookiesCheckbox,
  CookiesContainer,
  CookiesLink,
  CookiesLinksSection,
  Header,
  LinkIntroText,
  RejectButton,
  Text,
  TextSection,
} from '../index';
import { wrappedWithTheme } from '../../../Utilities/test/test-utils';

describe('Cookies', () => {
  afterEach(cleanup);

  test('renders with data-epo and part attributes', () => {
    const CookiesWithTheme = wrappedWithTheme(
      <Cookies data-testid="cookies">
        <span>Cookie content</span>
      </Cookies>
    );
    render(<CookiesWithTheme />);

    const root = screen.getByTestId('cookies');
    const dataEpo = root.getAttribute('data-epo');
    expect(dataEpo).toMatch(/^epo-cookies-.+$/);
    expect(root).toHaveAttribute('part', dataEpo ?? '');
    expect(screen.getByText('Cookie content')).toBeInTheDocument();
  });
});

describe('Cookies subcomponents', () => {
  afterEach(cleanup);

  test('CookiesContainer renders children inside the styled wrapper', () => {
    const CookiesContainerWithTheme = wrappedWithTheme(
      <CookiesContainer>
        <span>Container content</span>
      </CookiesContainer>
    );
    const { container } = render(<CookiesContainerWithTheme />);
    expect(screen.getByText('Container content')).toBeInTheDocument();
    expect(container.firstChild?.firstChild).not.toBeNull();
  });

  test('TextSection renders children', () => {
    const TextSectionWithTheme = wrappedWithTheme(
      <TextSection>
        <span>Section content</span>
      </TextSection>
    );
    render(<TextSectionWithTheme />);
    expect(screen.getByText('Section content')).toBeInTheDocument();
  });

  test('Header renders as h3 with typography utility classes', () => {
    const { container } = render(<Header>We use cookies</Header>);
    const heading = container.querySelector('h3');
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent('We use cookies');
    expect(heading).toHaveClass('h3', 'display-h3');
  });

  test('Text renders as paragraph with display-small utility class', () => {
    const { container } = render(<Text>Body copy</Text>);
    const paragraph = container.querySelector('p');
    expect(paragraph).toBeInTheDocument();
    expect(paragraph).toHaveTextContent('Body copy');
    expect(paragraph).toHaveClass('display-small', 'm-0');
  });

  test('LinkIntroText renders with display-small utility class', () => {
    const { container } = render(<LinkIntroText>For more information,</LinkIntroText>);
    const span = container.querySelector('span');
    expect(span).toHaveTextContent('For more information,');
    expect(span).toHaveClass('display-small');
  });

  test('Text merges a custom className with display-small utility class', () => {
    const { container } = render(<Text className="custom-text">Body copy</Text>);
    const paragraph = container.querySelector('p');
    expect(paragraph).toHaveClass('display-small', 'm-0', 'custom-text');
  });

  test('LinkIntroText merges a custom className with display-small utility class', () => {
    const { container } = render(<LinkIntroText className="custom-intro">For more information,</LinkIntroText>);
    const span = container.querySelector('span');
    expect(span).toHaveClass('display-small', 'custom-intro');
  });

  test('CheckboxSection renders children', () => {
    const CheckboxSectionWithTheme = wrappedWithTheme(
      <CheckboxSection>
        <CookiesCheckbox aria-label="Essential cookies">Essential cookies</CookiesCheckbox>
      </CheckboxSection>
    );
    render(<CheckboxSectionWithTheme />);
    expect(screen.getByText('Essential cookies')).toBeInTheDocument();
  });

  test('CookiesCheckbox toggles checked state', () => {
    const onChange = jest.fn();
    const CookiesCheckboxWithTheme = wrappedWithTheme(
      <CookiesCheckbox aria-label="YouTube cookies" onChange={onChange}>
        YouTube cookies
      </CookiesCheckbox>
    );
    render(<CookiesCheckboxWithTheme />);

    const checkbox = screen.getByRole('checkbox', { name: 'YouTube cookies' });
    fireEvent.click(checkbox);
    expect(onChange).toHaveBeenCalled();
  });

  test('CookiesLinksSection renders children', () => {
    const CookiesLinksSectionWithTheme = wrappedWithTheme(
      <CookiesLinksSection>
        <span>Links block</span>
      </CookiesLinksSection>
    );
    render(<CookiesLinksSectionWithTheme />);
    expect(screen.getByText('Links block')).toBeInTheDocument();
  });

  test('CookiesLink renders intro text and link when introText is provided', () => {
    const CookiesLinkWithTheme = wrappedWithTheme(
      <CookiesLink introText="For more information," url="https://example.com/policy">
        Privacy policy
      </CookiesLink>
    );
    render(<CookiesLinkWithTheme />);

    expect(screen.getByText('For more information,')).toBeInTheDocument();
    const link = screen.getByRole('link', { name: 'Privacy policy' });
    expect(link).toHaveAttribute('href', 'https://example.com/policy');
  });

  test('CookiesLink renders link only when introText is omitted', () => {
    const CookiesLinkWithTheme = wrappedWithTheme(
      <CookiesLink url="https://example.com/cookies">Cookie information</CookiesLink>
    );
    render(<CookiesLinkWithTheme />);

    expect(screen.queryByText('For more information,')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Cookie information' })).toHaveAttribute(
      'href',
      'https://example.com/cookies'
    );
  });

  test('ButtonSection renders children', () => {
    const ButtonSectionWithTheme = wrappedWithTheme(
      <ButtonSection>
        <div>Test Child</div>
      </ButtonSection>
    );
    render(<ButtonSectionWithTheme />);
    expect(screen.getByText('Test Child')).toBeInTheDocument();
  });

  test('AcceptButton renders children and handles click', () => {
    const clickAction = jest.fn();
    const AcceptButtonWithTheme = wrappedWithTheme(
      <AcceptButton clickAction={clickAction}>
        <span>Accept all</span>
      </AcceptButton>
    );
    render(<AcceptButtonWithTheme />);

    fireEvent.click(screen.getByText('Accept all'));
    expect(clickAction).toHaveBeenCalledTimes(1);
  });

  test('RejectButton renders children and handles click', () => {
    const clickAction = jest.fn();
    const RejectButtonWithTheme = wrappedWithTheme(
      <RejectButton clickAction={clickAction}>
        <span>Accept only essential</span>
      </RejectButton>
    );
    render(<RejectButtonWithTheme />);

    fireEvent.click(screen.getByText('Accept only essential'));
    expect(clickAction).toHaveBeenCalledTimes(1);
  });
});
