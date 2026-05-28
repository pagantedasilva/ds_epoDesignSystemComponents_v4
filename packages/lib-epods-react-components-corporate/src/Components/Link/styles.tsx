import { focusRing } from '../../Themes/base/focusRing';
import { StyleObject } from 'styletron-react';
import { LINK_SIZE, LINK_COLOR, LINK_ICON_SIZE, TLinkColor } from './types';

export const linkStyle = (color: TLinkColor = LINK_COLOR.DEFAULT): StyleObject => ({
  textDecoration: 'none',
  verticalAlign: 'top',
  borderRadius: 'var(--epods--link-border-radius, 0)',
  ':focus-visible': {
    ...focusRing,
  },
  color: color === LINK_COLOR.INVERTED ? 'var(--epods--link-inverted)' : 'var(--epods--link-text)',
  ':hover::after': {
    height: '0px !important',
  },
});

export const linkContentStyle = (color: TLinkColor = LINK_COLOR.DEFAULT): StyleObject => ({
  textDecoration: 'none',
  ':hover': {
    color: color === LINK_COLOR.INVERTED ? 'var(--epods--link-inverted)' : 'var(--epods--link-hover)',
    textDecorationLine: 'var(--epods--link-text-decoration-line, none)',
    textDecorationThickness: '1px',
  },
});

export const iconStyles = ({ size, color }): StyleObject => ({
  fontSize: `var(--epods--icon-${LINK_ICON_SIZE[size]}, inherit)`,
  color: `${color === LINK_COLOR.INVERTED ? 'var(--epods--link-inverted)' : ''} !important`,
  lineHeight: LIST_ICON_STYLE[size] ?? 'inherit',
});

const LIST_ICON_STYLE = {
  [LINK_SIZE.SMALL]: 'var(--epods--link-mini-line-height)',
  [LINK_SIZE.DEFAULT]: 'var(--epods--link-default-line-height)',
} as const;
