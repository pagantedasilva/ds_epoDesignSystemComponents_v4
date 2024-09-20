import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import { LandscapeCard, LandscapeCardImage, LandscapeCardPreHeader, LandscapeCardHeader, LandscapeCardBody, LandscapeCardButtons, LandscapeCardContent } from '../index';

describe('LandscapeCard', () => {
  it('should render the LandscapeCard component', () => {
    render(<LandscapeCard />);
    const cardElement = screen.getByRole('region');
    expect(cardElement).toBeInTheDocument();
  });

  it('should render with provided props', () => {
    render(
      <LandscapeCard>
        <LandscapeCardImage imageUrl="test-image.jpg" />
        <LandscapeCardContent>
          <LandscapeCardPreHeader>PreHeader</LandscapeCardPreHeader>
          <LandscapeCardHeader>Header</LandscapeCardHeader>
          <LandscapeCardBody>Body</LandscapeCardBody>
          <LandscapeCardButtons>Buttons</LandscapeCardButtons>
        </LandscapeCardContent>
      </LandscapeCard>
    );

    const imageElement = screen.getByRole('img');
    expect(imageElement).toHaveStyle(`background-image: url(test-image.jpg)`);

    const preHeaderElement = screen.getByText('PreHeader');
    expect(preHeaderElement).toBeInTheDocument();

    const headerElement = screen.getByText('Header');
    expect(headerElement).toBeInTheDocument();

    const bodyElement = screen.getByText('Body');
    expect(bodyElement).toBeInTheDocument();

    const buttonsElement = screen.getByText('Buttons');
    expect(buttonsElement).toBeInTheDocument();
  });

  it('should apply styles correctly', () => {
    render(
      <LandscapeCard style={{ width: '1200px' }}>
        <LandscapeCardImage imageUrl="test-image.jpg" />
        <LandscapeCardContent style={{ padding: '24px' }}>
          <LandscapeCardPreHeader>PreHeader</LandscapeCardPreHeader>
          <LandscapeCardHeader>Header</LandscapeCardHeader>
          <LandscapeCardBody>Body</LandscapeCardBody>
          <LandscapeCardButtons>Buttons</LandscapeCardButtons>
        </LandscapeCardContent>
      </LandscapeCard>
    );

    const cardElement = screen.getByRole('region');
    expect(cardElement).toHaveStyle('width: 1200px');

    const contentElement = screen.getByText('PreHeader').parentElement;
    expect(contentElement).toHaveStyle('padding: 24px');
  });
});