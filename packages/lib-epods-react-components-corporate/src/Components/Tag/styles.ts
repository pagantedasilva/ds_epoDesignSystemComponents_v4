import { TagProps } from '.';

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

export const getOutline = ({ outline, theme }: TagProps) => {
  return outline ? (theme == 'light' ? { boxShadow: '0 0 0px 1px #333' } : { boxShadow: '0 0 0px 1px #FFF' }) : {};
};

export const getSize = ({ size }: TagProps) => {
  return size == 'compact'
    ? {
        fontSize: 'var(--epods--font-size-c6)',
        lineHeight: 'var(--epods--line-height-c6)',
        height: '20px',
        paddingRight: 'var(--epods--space-inset-s)',
        paddingLeft: 'var(--epods--space-inset-s)',
        fontFamily: 'var(--epods--font-base-semibold)',
      }
    : {};
};

export const getTextSize = ({ size }: TagProps) => {
  return size == 'compact'
    ? {
        fontSize: 'inherit',
        lineHeight: 'inherit',
        fontFamily: 'inherit',
      }
    : {};
};

export const getIconSize = ({ size }: TagProps) => {
  return size == 'compact'
    ? {
        height: 'inherit',
      }
    : {};
};
