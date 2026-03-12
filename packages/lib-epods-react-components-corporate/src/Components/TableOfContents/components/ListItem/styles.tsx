import { StyleObject } from 'styletron-react';
import { focusRing } from '../../../../Themes/base/focusRing';
import { FlatNode } from '../../types';

export const treeItemFocusStyles = (node: FlatNode, isFocused: boolean): StyleObject => ({
  backgroundColor: isFocused ? 'var(--epods--color-bg-toc-active)' : undefined,
  marginLeft: `${(node.level - 1) * 12}px`,
  paddingLeft: node.hasChildren ? undefined : 'var(--epods--space-inset-l2, 36px)',
  ':hover': {
    backgroundColor: 'var(--epods--color-bg-toc-active)',
  },
  ':focus-visible': {
    backgroundColor: 'var(--epods--color-bg-toc-active)',
    ...focusRing,
  },
});

export const treeTextStyles: StyleObject = {
  paddingRight: 'var(--epods--space-inset-s)',
  width: '100%',
  color: 'var(--epods--color-text-primary)',
  textDecoration: 'none !important',
  ':visited': {
    color: 'inherit',
    textDecoration: 'none !important',
  },

  ':active': {
    color: 'inherit',
    textDecoration: 'none !important',
  },
};

export const treeIconWrapperStyles: StyleObject = {
  cursor: 'pointer',
};
