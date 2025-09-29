import { focusRing } from '../../Themes/base/focusRing';
import { StyleObject } from '../../Themes';
import { sizeMap, iconSizeMap } from './types';

export const linkWrapperStyle: StyleObject = {
  gap: 'var(--epods--space-inset-xs2)',
};

export const linkStyle: StyleObject = {
  textDecoration: 'none',
  verticalAlign: 'top',
  borderRadius: 'var(--epods--link-border-radius, 0)',
  ':focus-visible': {
    ...focusRing,
  },
  color: 'var(--epods--link-text)',
  ':hover::after': {
    height: '0px !important',
  },
};

export const linkContentStyle: StyleObject = {
  textDecoration: 'none',
  ':hover': {
    color: 'var(--epods--link-hover)',
    textDecorationLine: 'var(--epods--link-text-decoration-line, none)',
    textDecorationThickness: '1px',
  },
  ':active': {},
  ':visited': {},
};

export const iconStyles = ({ size }): StyleObject => ({
  fontSize: `var(--epods--icon-${iconSizeMap[size]}, inherit)`,
  lineHeight: listIconStyle[sizeMap[size]] ?? 'inherit',
});

const listIconStyle = {
  [sizeMap.small]: 'var(--epods--link-mini-line-height)',
  [sizeMap.default]: 'var(--epods--link-default-line-height)',
};
