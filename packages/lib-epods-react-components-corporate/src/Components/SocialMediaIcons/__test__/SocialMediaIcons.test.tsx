import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import { SocialMediaIcons, SocialMediaIconsProps } from '../';

describe('SocialMediaIcons', () => {
  const renderComponent = (props: SocialMediaIconsProps) => render(<SocialMediaIcons {...props} />);

  it('renders the Facebook icon by default', () => {
    const { container } = renderComponent({});
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('viewBox', '0 0 32 32');
  });

  it('renders the correct icon based on the variant prop', () => {
    const variants: SocialMediaIconsProps['variant'][] = ['Facebook', 'Twitter', 'Linkedin', 'Youtube', 'TikTok', 'Instagram'];
    variants.forEach(variant => {
      const { container } = renderComponent({ variant });
      expect(container.querySelector('svg')).toBeInTheDocument();
      expect(container.querySelector('svg')).toHaveAttribute('viewBox', '0 0 32 32');
    });
  });

  it('applies additional props to the span element', () => {
    const { container } = renderComponent({ variant: 'Twitter', className: 'custom-class' });
    expect(container.querySelector('span')).toHaveClass('custom-class');
  });

  it('forwards the ref to the span element', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<SocialMediaIcons ref={ref} variant="Linkedin" />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});