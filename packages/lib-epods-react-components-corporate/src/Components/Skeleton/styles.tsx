import { StyleObject } from 'styletron-react';
import { IDummyProps } from '@epo/epods-react-components/lib/Components/Skeleton/types';

const animationBgColor = 'var(--epods--skeleton-background-animation)';
const animationStripeColor = 'var(--epods--skeleton-background-animation-stripe)';
const gradients = [...Array(6).fill(animationBgColor), animationStripeColor, ...Array(5).fill(animationBgColor)];
const animationGradient = `linear-gradient(135deg, ${gradients.join(', ')})`;

export const rootStyle = ({ borderRadius, animation, rows }: IDummyProps): StyleObject => {
  const background = !!rows
    ? {}
    : animation
      ? { backgroundImage: animationGradient }
      : { backgroundImage: 'var(--epods--skeleton-background)' };

  return {
    borderRadius: borderRadius ?? 'var(--epods--skeleton-border-radius)',
    ...background,
  };
};

export const rowStyle = ({ borderRadius, rowHeight, animation }: IDummyProps): StyleObject => ({
  height: rowHeight ?? 'var(--epods--skeleton-row-height)',
  marginBottom: 'var(--epods--skeleton-margin-bottom)',
  borderRadius: borderRadius ?? 'var(--epods--skeleton-border-radius)',
  backgroundImage: animation ? animationGradient : 'var(--epods--skeleton-background)',
});
