import { StyleTagProps } from './types';

export const _theme = {
  light: {
    customColor: 'var(--epods--color-corporate-cool-grey-87)',
    hoverColor: 'var(--epods--color-corporate-cool-grey-87)',
    activeColor: 'var(--epods--color-corporate-cool-grey-87)',
    textColor: 'var(--epods--color-corporate-cool-grey-15)',
  },
  dark: {
    customColor: 'var(--epods--color-corporate-cool-grey-29)',
    hoverColor: 'var(--epods--color-corporate-cool-grey-29)',
    activeColor: 'var(--epods--color-corporate-cool-grey-29)',
    textColor: 'var(--epods--color-corporate-neutral-white)',
  },
};

export const getOutline = ({ outline, theme }: StyleTagProps) => {
  return outline ? (theme == 'light' ? { boxShadow: '0 0 0px 1px #333' } : { boxShadow: '0 0 0px 1px #FFF' }) : {};
};

export const getSize = ({ size }: StyleTagProps) => {
  return size == 'compact'
    ? {
        fontSize: 'var(--epods--font-size-c6)',
        lineHeight: 'var(--epods--line-height-c6)',
        height: 'var(--epods--tag-compact-height)',
        paddingRight: 'var(--epods--space-inset-s)',
        paddingLeft: 'var(--epods--space-inset-s)',
        fontFamily: 'var(--epods--font-base-semibold)',
      }
    : {};
};

export const getTextSize = ({ size }: StyleTagProps) => {
  return size == 'compact'
    ? {
        fontSize: 'inherit',
        lineHeight: 'inherit',
        fontFamily: 'inherit',
      }
    : {};
};

export const getIconSize = ({ size }: StyleTagProps) => {
  return size == 'compact'
    ? {
        height: 'inherit',
      }
    : {};
};
