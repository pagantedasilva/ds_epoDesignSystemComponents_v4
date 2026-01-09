import { cleanup, render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import React from 'react';
import { CategoryLabel } from '..';
import { CategoryLabelProps } from '../types';

expect.extend(toHaveNoViolations);

describe('Label Component', () => {
  const defaultProps: CategoryLabelProps = {
    type: 'regular',
    platform: 'Facebook',
  };

  afterEach(cleanup);

  it('renders the label text', () => {
    const { getByText } = render(<CategoryLabel {...defaultProps}>Test Label</CategoryLabel>);
    expect(getByText('Test Label')).toBeInTheDocument();
  });

  it('renders the correct type', () => {
    const { container } = render(<CategoryLabel {...defaultProps} type="special-promo" />);
    expect(container.firstChild).toHaveStyle('background-color: var(--epods--color-bg-primary-active)');
  });

  it('renders the social media icon when type is social-media', () => {
    const { container } = render(<CategoryLabel {...defaultProps} type="social-media" platform="Facebook" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('renders the label text when type is not social-media', () => {
    const { getByText } = render(
      <CategoryLabel {...defaultProps} type="regular">
        Regular Label
      </CategoryLabel>
    );
    expect(getByText('Regular Label')).toBeInTheDocument();
  });

  it('should have no accessibility violations', async () => {
    const { container } = render(<CategoryLabel {...defaultProps} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
