import {
  borderColor,
  borderRadius,
  borderStyle,
  borderWidth,
  marginSize,
  paddingSize,
} from '@epo/epods-react-components/lib/Utilities/utils/Theming';
import { StyleObject } from 'styletron-react';

export const popoverBodyStyles: StyleObject = {
  backgroundColor: 'var(--epods--color-bg)',
  boxShadow: 'var(--epods--dropdown-popover-box-shadow)',
  ...borderWidth('var(--epods--border-width)'),
  ...(borderStyle('solid') as StyleObject),
  ...borderColor('var(--epods--color-border)'),
  ...borderRadius('var(--epods--border-radius)'),
  ...paddingSize('0', '0', '0', '0'),
  ...marginSize('var(--epods--space-inset-xxs)', '0', '0', '0'),
};

export const inheritBorderStyle: { style: StyleObject } = { style: borderRadius('inherit') };
