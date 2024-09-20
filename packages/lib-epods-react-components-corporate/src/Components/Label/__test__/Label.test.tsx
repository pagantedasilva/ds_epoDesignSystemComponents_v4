import React from 'react';
import { render, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import { axe, toHaveNoViolations } from 'jest-axe';
import { Label, LabelProps } from '../';

expect.extend(toHaveNoViolations);

describe('Label Component', () => {
  const defaultProps: LabelProps = {
    variant: 'regular',
    labelText: 'Test Label',
    mediaIcon: 'Facebook',
    position: 'left',
  };

  afterEach(cleanup);

  it('renders the label text', () => {
    const { getByText } = render(<Label {...defaultProps} />);
    expect(getByText('Test Label')).toBeInTheDocument();
  });

  it('renders the correct variant', () => {
    const { container } = render(<Label {...defaultProps} variant="promotional" />);
    expect(container.firstChild).toHaveStyle('background-color: var(--epods--color-corporate-primary-blue-40)');
  });

  it('renders the correct position', () => {
    const { container } = render(<Label {...defaultProps} position="right" />);
    expect(container.firstChild).toHaveStyle('border-radius: 4px 0px 0px 4px');
  });

  it('renders the social media icon when variant is social-media', () => {
    const { container } = render(<Label {...defaultProps} variant="social-media" mediaIcon="Facebook" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('renders the label text when variant is not social-media', () => {
    const { getByText } = render(<Label {...defaultProps} variant="regular" labelText="Regular Label" />);
    expect(getByText('Regular Label')).toBeInTheDocument();
  });

  it('applies additional props to the span element', () => {
    const { container } = render(<Label {...defaultProps} className="custom-class" />);
    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('forwards the ref to the span element', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<Label ref={ref} {...defaultProps} />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });

  it('has no a11y violations', async () => {
    const { container } = render(<Label {...defaultProps} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
