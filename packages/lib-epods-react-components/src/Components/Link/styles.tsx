import { focusRing } from '../../Themes/base/focusRing';
import { styled } from '../../Themes';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';
import { borderRadius } from '../../Utilities/utils/Theming';
import { IDummyProps, TSize } from './types';
import { StyleObject } from 'styletron-react';

const LinkFontSizes: { [key: string]: string } = {
  default: 'var(--epods--link-default-font-size)',
  compact: 'var(--epods--link-compact-font-size)',
  mini: 'var(--epods--link-mini-font-size)',
};

const LinkLineHeightSizes: { [key: string]: string } = {
  default: 'var(--epods--link-default-line-height)',
  compact: 'var(--epods--link-compact-line-height)',
  mini: 'var(--epods--link-mini-line-height)',
};

const getFontSize = (size: TSize) => {
  const isPresetFontSize = ['default', 'compact', 'mini'].includes(size);
  return isPresetFontSize ? LinkFontSizes[size] : size;
};

const getLineHeight = (size: TSize) => {
  const isPresetLineHeight = ['default', 'compact', 'mini'].includes(size);
  return isPresetLineHeight ? LinkLineHeightSizes[size] : size;
};

/**
 * LINK STYLES
 */
export const linkStyles = ({ disabled, size }: { disabled: boolean; size: TSize }): StyleObject => {
  return {
    textDecoration: 'var(--epods--link-text-decoration-none)',
    fontFamily: 'var(--epods--link-font-family)',
    fontWeight: 'var(--epods--link-font-weight-normal)',
    fontSize: getFontSize(size),
    lineHeight: getLineHeight(size),
    cursor: disabled ? 'var(--epods--cursor-not-allowed)' : 'var(--epods--cursor-pointer)',
    ...borderRadius('var(--epods--border-radius-none)'),
    borderTopWidth: 'var(--epods--border-width-none)',
    borderRightWidth: 'var(--epods--border-width-none)',
    borderBottomWidth: 'var(--epods--link-border-bottom-width)',
    borderLeftWidth: 'var(--epods--border-width-none)',
    paddingRight: 'var(--epods--spacing-none)',
    paddingLeft: 'var(--epods--spacing-none)',
    borderBottomStyle: 'solid',
    borderBottomColor: 'var(--epods--color-transparent)',
    backgroundColor: 'var(--epods--color-transparent)',
    color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text)',
    display: 'inline-flex',
    alignItems: 'center',
    ':hover': {
      borderBottomWidth: 'var(--epods--border-width-xs)',
      marginBottom: 'var(--epods--margin-border-offset)',
      color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-hover)',
      borderBottomColor: 'var(--epods--color-transparent)',
      textDecoration: 'var(--epods--link-text-decoration-none)',
    },
    ':active': {
      color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-active)',
      textDecoration: 'var(--epods--link-text-decoration-none)',
    },
    ':visited': {
      color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-visited)',
      textDecoration: 'var(--epods--link-text-decoration-none)',
    },
    ':focus': focusRing,
  };
};

export const StyledLink = styled<'a', IDummyProps, typeof Theme>('a', ({ disabled, size = 'default' }) => ({
  textDecoration: 'var(--epods--link-text-decoration-none)',
  fontFamily: 'var(--epods--link-font-family)',
  fontSize: getFontSize(size),
  fontWeight: 'var(--epods--link-font-weight-normal)',
  lineHeight: getLineHeight(size),
  cursor: disabled ? 'var(--epods--cursor-not-allowed)' : 'var(--epods--cursor-pointer)',
  borderBottomWidth: 'var(--epods--link-border-bottom-width)',
  borderBottomStyle: 'solid',
  borderBottomColor: 'var(--epods--color-transparent)',
  color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text)',
  position: 'relative',
  ':hover': {
    borderBottomWidth: 'var(--epods--link-border-bottom-width)',
    color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-hover)',
    borderBottomColor: 'var(--epods--color-transparent)',
    textDecoration: 'var(--epods--link-text-decoration-none)',
  },
  ':active': {
    color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-active)',
    textDecoration: 'var(--epods--link-text-decoration-none)',
  },
  ':visited': {
    color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-visited)',
    textDecoration: 'var(--epods--link-text-decoration-none)',
  },
  ':focus': focusRing,
  '::after': {
    content: '""',
    position: 'relative',
    left: 'var(--epods--spacing-none)',
    right: 'var(--epods--spacing-none)',
    bottom: 'var(--epods--spacing-none)',
    height: 'var(--epods--spacing-none)',
    backgroundColor: 'var(--epods--color-bg-primary-active)',
    opacity: 'var(--epods--opacity-full)',
  },
  ':hover::after': {
    height: 'var(--epods--link-after-height)',
  },
}));

/** Icons */
export const iconStyles = ({ disabled, size = 'default' }: IDummyProps, propsStyles?: StyleObject): StyleObject => ({
  fontSize: getFontSize(size),
  fontWeight: 'var(--epods--link-font-weight-normal)',
  lineHeight: getLineHeight(size),
  verticalAlign: 'sub',
  color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text)',
  ':hover': {
    color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-hover)',
  },
  ':active': {
    color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-active)',
  },
  ':visited': {
    color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-visited)',
  },
  ...propsStyles,
});

export const wrapperStyle = (): StyleObject => {
  return { display: 'inline-flex' };
};

export const iconBeforeStyles = (props: IDummyProps): StyleObject => {
  return { marginRight: props.children ? 'var(--epods--link-icon-margin)' : 'var(--epods--spacing-none)' };
};

export const iconAfterStyles = (props: IDummyProps): StyleObject => {
  return { marginLeft: props.children ? 'var(--epods--link-icon-margin)' : 'var(--epods--spacing-none)' };
};
