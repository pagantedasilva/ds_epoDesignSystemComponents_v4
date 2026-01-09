import {
  borderRadius,
  borderWidth,
  borderColor,
  paddingSize,
  marginSize,
} from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { focusRing } from '../../Themes/base/focusRing';
import { StyleObject } from 'styletron-react';
import { FilterProps } from './types';

export const popoverBodyStyle = {
  zIndex: 100,
  overflow: 'hidden',
  boxShadow: 'var(--epods--popover-box-shadow)',
  ...borderRadius('6px'),
  ...borderWidth('var(--epods--border-width)'),
  borderStyle: 'solid',
  ...borderColor('var(--epods--color-border-light)'),
  backgroundColor: 'var(--epods--color-bg-third-elevation)',
  width: 'auto',
  height: 'auto',
};

export const popoverInnerStyle = {
  ...paddingSize('0', '0', '0', '0'),
  backgroundColor: 'var(--epods--color-bg)',
};

export const listItemStyle = ({
  $isHighlighted,
  hasSubItems,
  type,
}: {
  $isHighlighted: boolean;
  hasSubItems: boolean;
  type: FilterProps['type'];
}): StyleObject => ({
  color: 'var(--epods--color-text-primary)',
  ...marginSize('0', '0', '0', '0'),
  ...paddingSize('0', '0', '0', '0'),
  backgroundColor: 'transparent',
  borderRadius: 'var(--epods--border-radius)',
  ...($isHighlighted && type !== 'multi-level' && focusRing),
  ':focus-within': {
    boxShadow: 'none !important',
    outline: 'none !important',
  },
});

export const listUlStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--epods--space-inset-s2)',
  overflow: 'visible',
};

export const popoverContentWrapperStyles: StyleObject = {
  ...paddingSize(
    'var(--epods--space-inset-s3)',
    'var(--epods--space-inset-m)',
    'var(--epods--space-inset-m)',
    'var(--epods--space-inset-m)'
  ),
  cursor: 'default',
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--epods--space-inset-s2)',
};

export const popoverContentActionButtonStyles = (overrides?: StyleObject): StyleObject => ({
  borderTop: '1px solid var(--epods--color-border)',
  paddingTop: 'var(--epods--space-inset-s2)',
  display: 'flex',
  justifyContent: 'flex-end',
  gap: 'var(--epods--space-inset-xs2)',
  ...overrides,
});

export const subItemLabelWrapperStyles: StyleObject = {
  display: 'flex',
  flexDirection: 'column',
  gap: 'var(--epods--space-inset-m)',
  paddingTop: 'var(--epods--space-inset-s3)',
  paddingLeft: 'var(--epods--space-inset-m1)',
};

export const checkboxItemStyles = (isSubItemLabel: boolean): StyleObject => ({
  ...(isSubItemLabel && {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
  }),

  borderRadius: 'var(--epods--border-radius)',

  ':hover': {
    backgroundColor: 'var(--epods--list-item-bg-hover)',
  },

  ':focus': {
    ...focusRing,
  },
});

export const radioItemStyles: StyleObject = {
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  gap: 'var(--epods--space-inset-s)',
  fontSize: 'var(--epods--font-size-h6)',
  fontFamily: 'var(--epods--font-base)',
};
