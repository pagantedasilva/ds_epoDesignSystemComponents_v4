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
    textDecoration: 'none',
    fontFamily: 'var(--epods--link-font-family)',
    fontWeight: 'var(--epods--font-weight)',
    fontSize: getFontSize(size),
    lineHeight: getLineHeight(size),
    cursor: disabled ? 'not-allowed' : 'pointer',
    ...borderRadius('0px'),
    borderTopWidth: '0px',
    borderRightWidth: '0px',
    borderBottomWidth: 'var(--epods--link-border-bottom-width)',
    borderLeftWidth: '0px',
    paddingRight: '0',
    paddingLeft: '0',
    borderBottomStyle: 'solid',
    borderBottomColor: 'transparent',
    backgroundColor: 'transparent',
    color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text)',
    display: 'inline-flex',
    alignItems: 'center',
    ':hover': {
      borderBottomWidth: '1px',
      marginBottom: '-1px',
      color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-hover)',
      borderBottomColor: 'unset',
      textDecoration: 'none',
    },
    ':active': {
      color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-active)',
      textDecoration: 'none',
    },
    ':visited': {
      color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-visited)',
      textDecoration: 'none',
    },
    ':focus': focusRing,
  };
};

export const StyledLink = styled<'a', IDummyProps, typeof Theme>('a', ({ disabled, size = 'default' }) => ({
  textDecoration: 'none',
  fontFamily: 'var(--epods--link-font-family)',
  fontSize: getFontSize(size),
  fontWeight: 'normal',
  lineHeight: getLineHeight(size),
  cursor: disabled ? 'not-allowed' : 'pointer',
  borderBottomWidth: 'var(--epods--link-border-bottom-width)',
  borderBottomStyle: 'solid',
  borderBottomColor: 'transparent',
  color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text)',
  position: 'relative',
  ':hover': {
    borderBottomWidth: 'var(--epods--link-border-bottom-width)',
    color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-hover)',
    borderBottomColor: 'unset',
    textDecoration: 'none',
  },
  ':active': {
    color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-active)',
    textDecoration: 'none',
  },
  ':visited': {
    color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-visited)',
    textDecoration: 'none',
  },
  ':focus': focusRing,
  '::after': {
    content: '""',
    position: 'absolute',
    left: '0',
    right: '0',
    bottom: '0',
    height: '0',
    backgroundColor: 'var(--epods--color-bg-primary-active)',
    opacity: '1',
  },
  ':hover::after': {
    height: 'var(--epods--link-after-height)',
  },
}));

/** Icons */
export const iconStyles = ({ disabled, size = 'default' }: IDummyProps, propsStyles?: StyleObject): StyleObject => ({
  fontSize: getFontSize(size),
  fontWeight: 'normal',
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
  return { marginRight: props.children ? 'var(--epods--link-icon-margin)' : '0' };
};

export const iconAfterStyles = (props: IDummyProps): StyleObject => {
  return { marginLeft: props.children ? 'var(--epods--link-icon-margin)' : '0' };
};
