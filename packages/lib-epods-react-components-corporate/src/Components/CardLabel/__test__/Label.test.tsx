import React from 'react';
import { render, cleanup } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { CardLabel, CardLabelProps } from '..';

expect.extend(toHaveNoViolations);

describe('Label Component', () => {
  const defaultProps: CardLabelProps = {
    variant: 'regular',
    mediaIcon: 'Facebook',
    position: 'left',
  };

  afterEach(cleanup);

  it('renders the label text', () => {
    const { getByText } = render(<CardLabel {...defaultProps}>Test Label</CardLabel>);
    expect(getByText('Test Label')).toBeInTheDocument();
  });

  it('renders the correct variant', () => {
    const { container } = render(<CardLabel {...defaultProps} variant="promotional" />);
    expect(container.firstChild).toHaveStyle('background-color: var(--epods--color-bg-primary-active)');
  });

  it('renders the social media icon when variant is social-media', () => {
    const { container } = render(<CardLabel {...defaultProps} variant="social-media" mediaIcon="Facebook" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('renders the label text when variant is not social-media', () => {
    const { getByText } = render(
      <CardLabel {...defaultProps} variant="regular">
        Regular Label
      </CardLabel>
    );
    expect(getByText('Regular Label')).toBeInTheDocument();
  });

  it('should have no accessibility violations', async () => {
    const { container } = render(<CardLabel {...defaultProps} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
