import { StyleObject } from 'styletron-react';
import { ChipProps } from './types';
import { focusRing } from '../../Themes/base/focusRing';

export const getTextColor = (theme = 'light', isDisabled = false) => {
  if (isDisabled) {
    return theme === 'light'
      ? 'var(--epods--color-corporate-cool-grey-60)'
      : 'var(--epods--color-corporate-neutral-white)';
  }

  return {
    light: 'var(--epods--color-corporate-cool-grey-15)',
    dark: 'var(--epods--color-corporate-neutral-white)',
  }[theme];
};

export const getActiveColor = (theme: string) =>
  ({
    light: 'var(--epods--color-corporate-cool-grey-78)',
    dark: 'var(--epods--color-corporate-cool-grey-15)',
  })[theme];

export const getActiveActionBtnColor = (theme: string) =>
  ({
    light: 'var(--epods--color-corporate-cool-grey-78)',
    dark: 'var(--epods--color-corporate-neutral-white-transparent-15)',
  })[theme];

export const getHoverColor = (theme: string, isDeletable = false) => {
  if (isDeletable) return undefined;

  return {
    light: 'var(--epods--color-corporate-cool-grey-94)',
    dark: 'var(--epods--color-corporate-cool-grey-35)',
  }[theme];
};

export const getActionButtonHoverColor = (theme: string) =>
  ({
    light: 'var(--epods--color-corporate-cool-grey-94)',
    dark: 'var(--epods--color-corporate-neutral-white-transparent-5)',
  })[theme];

export const getTagSize = (size: string) =>
  ({
    tiny: 'var(--epods--tag-size-tiny)',
    small: 'var(--epods--tag-size-small)',
    medium: 'var(--epods--tag-size-medium)',
  })[size];

export const getTagPaddings = (size: string) =>
  ({
    tiny: 'var(--epods--tag-padding-tiny)',
    small: 'var(--epods--tag-padding-small) !important',
    medium: 'var(--epods--tag-padding-medium)',
  })[size];

export const getBGColor = (theme = 'light') =>
  ({
    light: 'var(--epods--color-corporate-cool-grey-87)',
    dark: 'var(--epods--color-corporate-grey-500)',
  })[theme];

export const getTextLineHeight = (size: string) =>
  ({
    tiny: 'var(--epods--tag-tiny-line-height)',
    small: 'var(--epods--tag-small-line-height)',
    medium: 'var(--epods--tag-small-line-height)',
  })[size];

export const tagTextStyles = (props: ChipProps, size: string, isGhost: boolean): StyleObject => {
  const { isDisabled, isTruncated, theme } = props;

  return {
    maxWidth: isTruncated ? 'var(--epods--tag-content-max-width, 180px)' : undefined,
    overflow: undefined,
    textOverflow: undefined,
    lineHeight: getTextLineHeight(size),
    fontSize: size === 'tiny' ? 'var(--epods--tag-font-tiny)' : 'var(--epods--tag-font-small)',
    fontFamily: 'var(--epods--font-base)',
    fontWeight: 'var(--epods--text-regular-font-weight)',
    color: isGhost ? 'var(--epods--color-corporate-cool-grey-47)' : getTextColor(theme, isDisabled),
  };
};

export const rootStyles = (props: ChipProps): StyleObject => {
  const { theme = 'light', size = 'small', isDisabled } = props;

  const commonRootStyles = {
    borderRadius: 'var(--epods--tag-border-radius)',
    marginRight: 'var(--epods--tag-margin-right)',
    ':focus-visible': focusRing,
  };

  if (isDisabled) {
    return {
      backgroundColor:
        theme === 'light' ? 'var(--epods--color-corporate-cool-grey-97)' : 'var(--epods--color-corporate-cool-grey-78)',
      height: getTagSize(size),
      cursor: 'not-allowed',
      padding: getTagPaddings(size),
      ...commonRootStyles,
    };
  }

  return {
    backgroundColor: getBGColor(theme),
    height: getTagSize(size),
    padding: getTagPaddings(size),
    ...commonRootStyles,
  };
};

export const actionStyles = (theme: string, isDisabled: boolean): StyleObject => ({
  height: 'var(--epods--tag-action-size)',
  width: 'var(--epods--tag-action-size)',
  borderRadius: 'var(--epods--tag-action-border-radius)',
  margin: 'var(--epods--tag-action-margin)',
  background: 'var(--epods--tag-action-background-color)',
  padding: 'var(--epods--tag-action-padding)',
  cursor: isDisabled ? 'not-allowed' : 'pointer',
  pointerEvents: isDisabled ? 'none' : 'auto',
  ':hover': isDisabled ? {} : { backgroundColor: getActionButtonHoverColor(theme) },
  ':active': isDisabled ? {} : { backgroundColor: getActiveActionBtnColor(theme) },
});

export const ghostTagRootStyles = (size: string): StyleObject => ({
  backgroundColor: 'transparent',
  border: '1px solid var(--epods--color-corporate-cool-grey-73)',
  borderRadius: 'var(--epods--tag-border-radius)',
  height: getTagSize(size),
  padding: getTagPaddings(size),
});
