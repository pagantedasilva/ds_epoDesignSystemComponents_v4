import React from 'react';
import { render, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Label, LabelProps } from '..';

expect.extend(toHaveNoViolations);

describe('Label Component', () => {
  const defaultProps: LabelProps = {
    variant: 'regular',
    mediaIcon: 'Facebook',
    position: 'left',
  };

  afterEach(cleanup);

  it('renders the label text', () => {
    const { getByText } = render(<Label {...defaultProps}>Test Label</Label>);
    expect(getByText('Test Label')).toBeInTheDocument();
  });

  it('renders the correct variant', () => {
    const { container } = render(<Label {...defaultProps} variant="promotional" />);
    expect(container.firstChild).toHaveStyle('background-color: var(--epods--color-bg-primary-active)');
  });

  it('renders the social media icon when variant is social-media', () => {
    const { container } = render(<Label {...defaultProps} variant="social-media" mediaIcon="Facebook" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('renders the label text when variant is not social-media', () => {
    const { getByText } = render(
      <Label {...defaultProps} variant="regular">
        Regular Label
      </Label>
    );
    expect(getByText('Regular Label')).toBeInTheDocument();
  });

  it('should have no accessibility violations', async () => {
    const { container } = render(<Label {...defaultProps} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
