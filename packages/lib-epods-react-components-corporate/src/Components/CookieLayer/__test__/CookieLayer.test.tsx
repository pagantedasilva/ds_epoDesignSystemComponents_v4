import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import { ButtonSection, AcceptButton, RejectButton } from '../cookieLayerSubcomponents';

describe('CookieLayer Subcomponents', () => {
  test('ButtonSection renders children correctly', () => {
    const { getByText } = render(
      <ButtonSection>
        <div>Test Child</div>
      </ButtonSection>
    );
    expect(getByText('Test Child')).toBeInTheDocument();
  });

  test('AcceptButton renders children correctly', () => {
    const { getByText } = render(
      <AcceptButton>
        <div>Accept Button</div>
      </AcceptButton>
    );
    expect(getByText('Accept Button')).toBeInTheDocument();
  });

  test('RejectButton renders children correctly', () => {
    const { getByText } = render(
      <RejectButton>
        <div>Reject Button</div>
      </RejectButton>
    );
    expect(getByText('Reject Button')).toBeInTheDocument();
  });

});