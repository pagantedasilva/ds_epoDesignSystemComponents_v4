import { focusRing } from '../../Themes/base/focusRing';
import { LINK_SIZE, IDummyProps, TSize } from './types';
import { borderRadius } from '../../Utilities/utils/Theming';
import { StyleObject } from 'styletron-react';

const visitedSelectorsArray = [':visited', ':visited i'];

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

const getUnderlineColor = (isUnderlined: boolean | undefined) => {
  return isUnderlined ? 'currentColor' : 'transparent';
};

/**
 * LINK STYLES
 */
export const customLinkStyles = ({ disabled, size }: { disabled: boolean; size: TSize }): StyleObject => {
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
  };
};

export const buttonStyles = ({
  disabled,
  size,
  $isUnderlined,
}: {
  disabled: boolean | undefined;
  $isUnderlined: boolean | undefined;
  size: TSize;
}): StyleObject => {
  return {
    textDecoration: 'none',
    fontFamily: 'var(--epods--link-font-family)',
    fontWeight: 'var(--epods--font-weight)',
    fontSize: getFontSize(size),
    lineHeight: getLineHeight(size),
    cursor: disabled ? 'not-allowed' : 'pointer',
    pointerEvents: disabled ? 'none' : 'auto',
    ...borderRadius('0px'),
    borderTopWidth: '0px',
    borderRightWidth: '0px',
    borderBottomWidth: 'var(--epods--link-border-bottom-width)',
    borderLeftWidth: '0px',
    paddingRight: '0',
    paddingLeft: '0',
    backgroundColor: 'transparent',
    borderBottomStyle: 'solid',
    borderBottomColor: getUnderlineColor($isUnderlined),
    color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text)',
    display: 'inline-flex',
    alignItems: 'center',
    ':hover': {
      color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-hover)',
      borderBottomColor: disabled ? 'transparent' : 'unset',
      textDecoration: 'none',
    },
    ':active': {
      color: disabled ? 'var(--epods--color-link-text-disabled)' : 'var(--epods--color-link-text-active)',
      textDecoration: 'none',
    },
    ':focus': focusRing,
  };
};

export const anchorStyles = ({
  $isUnderlined,
  size = LINK_SIZE.DEFAULT,
}: IDummyProps & { $isUnderlined?: boolean }): StyleObject => ({
  textDecoration: 'none',
  fontFamily: 'var(--epods--link-font-family)',
  fontSize: getFontSize(size),
  fontWeight: 'normal',
  lineHeight: getLineHeight(size),
  borderBottomWidth: 'var(--epods--link-border-bottom-width)',
  borderBottomStyle: 'solid',
  borderBottomColor: getUnderlineColor($isUnderlined),
  alignItems: 'center',
  color: 'var(--epods--color-link-text)',
  position: 'relative',
  ':hover': {
    color: 'var(--epods--color-link-text-hover)',
    borderBottomWidth: 'var(--epods--link-border-bottom-width)',
    borderBottomColor: $isUnderlined ? 'currentColor' : 'unset',
    textDecoration: 'none',
  },
  ':active': {
    color: 'var(--epods--color-link-text-active)',
    textDecoration: 'none',
  },
  ...Object.fromEntries(
    visitedSelectorsArray.map((selector) => [selector, { color: 'var(--epods--color-link-text-visited)' }])
  ),
  ':focus': focusRing,
  '::after': {
    content: '""',
    display: 'block',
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
});

/** Icons */
export const iconStyles = ({ size = LINK_SIZE.DEFAULT }: IDummyProps, propsStyles?: StyleObject): StyleObject => ({
  fontSize: getFontSize(size),
  fontWeight: 'normal',
  lineHeight: getLineHeight(size),
  verticalAlign: 'sub',
  color: 'inherit',
  ...propsStyles,
});

export const wrapperStyle = (): StyleObject => {
  return { display: 'inline-flex' };
};

export const iconBeforeStyles = (props: Pick<IDummyProps, 'children'>): StyleObject => {
  return { marginRight: props.children ? 'var(--epods--link-icon-margin)' : '0' };
};

export const iconAfterStyles = (props: Pick<IDummyProps, 'children'>): StyleObject => {
  return { marginLeft: props.children ? 'var(--epods--link-icon-margin)' : '0' };
};
