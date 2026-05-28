import { borderRadius, paddingSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { StyleObject } from 'styletron-react';
import { RequiredProp } from './types';

const commonStyles = (position: RequiredProp<'position'>): StyleObject => {
  const borderRadiusMap: Record<RequiredProp<'position'>, StyleObject | undefined> = {
    left: borderRadius('0px', 'var(--epods--border-radius)', 'var(--epods--border-radius)', '0px'),
    right: borderRadius('var(--epods--border-radius)', '0px', '0px', 'var(--epods--border-radius)'),
  };

  return {
    color: 'var(--epods--color-text-inverted)',
    fontWeight: 'var(--epods--text-semibold-font-weight)',
    ...borderRadiusMap[position],
  };
};

export const labelVariantsStyles = (position: RequiredProp<'position'>): Record<RequiredProp<'type'>, StyleObject> => ({
  regular: {
    backgroundColor: 'var(--epods--color-bg-secondary-active)',
    fontSize: 'var(--epods--font-size-tiny)',
    ...paddingSize(
      '3px',
      'var(--epods--space-inset-s)',
      'var(--epods--space-inset-xxs)',
      'var(--epods--space-inset-s)'
    ),
    ...commonStyles(position),
  },
  'special-promo': {
    backgroundColor: 'var(--epods--color-bg-active)',
    fontSize: 'var(--epods--font-size-small)',
    ...paddingSize(
      'var(--epods--space-inset-xxs)',
      'var(--epods--space-inset-m)',
      '5px',
      'var(--epods--space-inset-m)'
    ),
    ...commonStyles(position),
  },
  'social-media': {
    width: 'var(--epods--icon-medium-2)',
    height: 'var(--epods--icon-medium-2)',
  },
});
