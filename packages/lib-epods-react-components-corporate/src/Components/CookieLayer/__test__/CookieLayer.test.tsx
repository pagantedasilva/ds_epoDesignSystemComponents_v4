import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import { ButtonSection, SecondaryButton, PrimaryButton } from '../cookieLayerSubcomponents';

describe('CookieLayer Subcomponents', () => {
  test('ButtonSection renders children correctly', () => {
    const { getByText } = render(
      <ButtonSection>
        <div>Test Child</div>
      </ButtonSection>
    );
    expect(getByText('Test Child')).toBeInTheDocument();
  });

  test('SecondaryButton renders children correctly', () => {
    const { getByText } = render(
      <SecondaryButton>
        <div>Secondary Button</div>
      </SecondaryButton>
    );
    expect(getByText('Secondary Button')).toBeInTheDocument();
  });

  test('PrimaryButton renders children correctly', () => {
    const { getByText } = render(
      <PrimaryButton>
        <div>Primary Button</div>
      </PrimaryButton>
    );
    expect(getByText('Primary Button')).toBeInTheDocument();
  });

});