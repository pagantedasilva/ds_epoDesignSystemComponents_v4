import React from 'react';
import { render } from '@testing-library/react';
import { SocialMediaIcons } from '../';
import { SocialMediaIconsProps, SoMeIconsVariant } from '../types';

describe('SocialMediaIcons', () => {
  const renderComponent = (props: SocialMediaIconsProps) => render(<SocialMediaIcons {...props} />);

  it('renders the Facebook icon by default', () => {
    const { container } = renderComponent({});
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('viewBox', '0 0 32 32');
  });

  it('renders the correct icon based on the variant prop', () => {
    const variants: SoMeIconsVariant[] = ['Facebook', 'Twitter', 'LinkedIn', 'Youtube', 'TikTok', 'Instagram'];
    const getExpectedViewBox = (variant: SoMeIconsVariant) => (variant === 'Twitter' ? '0 0 34 34' : '0 0 32 32');

    variants.forEach((mediaVariant) => {
      const { container } = renderComponent({ variant: mediaVariant });
      expect(container.querySelector('svg')).toBeInTheDocument();
      expect(container.querySelector('svg')).toHaveAttribute('viewBox', getExpectedViewBox(mediaVariant));
    });
  });

  it('applies additional props to the span element', () => {
    const { container } = renderComponent({ variant: 'Twitter', className: 'custom-class' });
    expect(container.querySelector('span')).toHaveClass('custom-class');
  });

  it('forwards the ref to the span element', () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<SocialMediaIcons ref={ref} variant="LinkedIn" />);
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });
});
