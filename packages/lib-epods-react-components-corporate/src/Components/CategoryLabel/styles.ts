import { paddingSize } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { StyleObject } from 'styletron-react';
import { CategoryLabelProps } from './types';

const commonStyles = {
  color: 'var(--epods--color-corporate-neutral-white)',
  fontWeight: 'var(--epods--text-semibold-font-weight)',
  borderRadius: '0px var(--epods--border-radius) var(--epods--border-radius) 0px',
};

export const labelVariantsStyles: Record<NonNullable<CategoryLabelProps['type']>, StyleObject> = {
  regular: {
    backgroundColor: 'var(--epods--color-bg-secondary-active)',
    fontSize: 'var(--epods--font-size-tiny)',
    ...paddingSize(
      '3px',
      'var(--epods--space-inset-s)',
      'var(--epods--space-inset-xxs)',
      'var(--epods--space-inset-s)'
    ),
    ...commonStyles,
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
    ...commonStyles,
  },
  'social-media': {
    width: 'var(--epods--icon-medium-2)',
    height: 'var(--epods--icon-medium-2)',
  },
};
