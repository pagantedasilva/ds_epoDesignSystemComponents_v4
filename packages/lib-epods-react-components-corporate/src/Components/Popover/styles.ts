import { borderColor, borderWidth, borderRadius } from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { StyleObject } from 'styletron-react';

export const borderStyle = ({ isArrow = false }: { isArrow?: boolean }) => ({
  ...borderColor('var(--epods--color-border)'),
  ...borderWidth('var(--epods--border-width)'),
  ...(!isArrow && borderRadius('var(--epods--border-radius)')),
});

export const closeIconWrapperStyles: StyleObject = {
  position: 'absolute',
  top: 'var(--epods--space-inset-xs2)',
  right: 'var(--epods--space-inset-xs2)',
};
