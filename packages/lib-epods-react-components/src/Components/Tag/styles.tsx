import { borderRadius, borderWidth, paddingSize, marginSize, borderColor } from '../../Utilities/utils/Theming';
import { IDummyProps, TSize, TTheme } from './types';
import { focusRing } from '../..//Themes/base/focusRing';
import { StyleObject } from 'styletron-react';
import { ConfigurationOverride } from 'baseui/helpers/overrides';

const backgroundColors: { [key: string]: string } = {
  indigo: 'var(--epods--color-bg-tag-indigo)',
  cyan: 'var(--epods--color-bg-tag-cyan)',
  'blue-grey': 'var(--epods--color-bg-tag-bluegrey)',
  outline: 'var(--epods--color-bg-tag-outline)',
  'outline-indigo': 'var(--epods--color-bg-tag-indigo)',
  'outline-cyan': 'var(--epods--color-bg-tag-cyan)',
  'outline-blue-grey': 'var(--epods--color-bg-tag-bluegrey)',
};
const borderColors: { [key: string]: string } = {
  indigo: 'var(--epods--color-border-tag)',
  cyan: 'var(--epods--color-border-tag)',
  'blue-grey': 'var(--epods--color-border-tag)',
  outline: 'var(--epods--color-border-tag-outline)',
  'outline-indigo': 'var(--epods--color-border-tag-outline)',
  'outline-cyan': 'var(--epods--color-border-tag-outline)',
  'outline-blue-grey': 'var(--epods--color-border-tag-outline)',
};
const closableHoverColors: { [key: string]: string } = {
  indigo: 'var(--epods--color-bg-tag-indigo-hover)',
  cyan: 'var(--epods--color-bg-tag-cyan-hover)',
  'blue-grey': 'var(--epods--color-bg-tag-bluegrey-hover)',
  outline: 'var(--epods--color-bg-tag-outline-hover)',
  'outline-indigo': 'var(--epods--color-bg-tag-indigo-hover)',
  'outline-cyan': 'var(--epods--color-bg-tag-cyan-hover)',
  'outline-blue-grey': 'var(--epods--color-bg-tag-bluegrey-hover)',
};
const closableClickColors: { [key: string]: string } = {
  indigo: 'var(--epods--color-bg-tag-indigo-active)',
  cyan: 'var(--epods--color-bg-tag-cyan-active)',
  'blue-grey': 'var(--epods--color-bg-tag-bluegrey-active)',
  outline: 'var(--epods--color-bg-tag-outline-active)',
  'outline-indigo': 'var(--epods--color-bg-tag-indigo-active)',
  'outline-cyan': 'var(--epods--color-bg-tag-cyan-active)',
  'outline-blue-grey': 'var(--epods--color-bg-tag-bluegrey-active)',
};

export const getTextColor = (theme: keyof typeof TTheme) => {
  if (theme === 'outline') return 'var(--epods--color-text-tag-outline)';

  return 'var(--epods--color-text-tag)';
};

export const getDisabledBackgroundColor = (theme: keyof typeof TTheme) => {
  if (theme === 'outline' || theme === 'outline-indigo' || theme === 'outline-cyan' || theme === 'outline-blue-grey')
    return 'var(--epods--color-bg-tag-outline-disabled)';

  return 'var(--epods--color-bg-tag-disabled)';
};

export const tagDefaultStyles = (props: IDummyProps, size: keyof typeof TSize): StyleObject => {
  const { theme } = props;
  const _hover = props.hoverColor ? { backgroundColor: props.hoverColor } : {};
  const _active = props.activeColor ? { backgroundColor: props.activeColor } : {};

  const BG = {
    ...borderWidth('0px'),
    backgroundColor: `${props.customColor || backgroundColors[theme]} !important`,
    ':hover': {
      boxShadow: 'none',
      ..._hover,
    },
    ':active': {
      ..._active,
    },
  };

  return {
    ...borderRadius('var(--epods--border-radius-tag)'),
    height: size === 'default' ? 'var(--epods--tag-default-height)' : 'var(--epods--tag-compact-height)',
    paddingLeft: 'var(--epods--tag-action-padding-left)',
    paddingRight: props.closeable || props.closeable === undefined ? 0 : 'var(--epods--space-inset-s)',
    ...BG,
    ...marginSize('var(--epods--space-inset-xs2)', 'var(--epods--space-inset-s)', 'var(--epods--space-inset-xs2)', '0'), // Tag might be used in group of tags; to remove double horintal space between them
  };
};

export const tagOutlinedStyles = (props: IDummyProps): StyleObject => {
  const { theme } = props;

  return {
    ...borderWidth('1px'),
    ...borderColor(
      props.disabled
        ? 'var(--epods--color-text-tag-disabled)'
        : props.customColor || 'var(--epods--color-text-tag-outline)'
    ),
    backgroundColor: `${props.customColor || backgroundColors[theme]} !important`,
  };
};

export const tagActionStyles = (
  props: IDummyProps,
  $isFocused: boolean,
  size: keyof typeof TSize
): ConfigurationOverride => {
  const { theme } = props; // theme variants

  const BG = {
    backgroundColor: props.customColor || backgroundColors[theme],
    ':hover': {
      backgroundColor: props.disabled ? backgroundColors[theme] : props.hoverColor || closableHoverColors[theme],
      borderLeftColor: props.disabled ? getDisabledBackgroundColor(theme) : borderColors[theme],
    },
    ':active': {
      backgroundColor: props.disabled ? getDisabledBackgroundColor(theme) : closableClickColors[theme],
      borderLeftColor: props.disabled ? getDisabledBackgroundColor(theme) : borderColors[theme],
    },
    ':focus': focusRing,
  };

  const isOutline = props.theme.includes('outline');

  return {
    width: 'var(--epods--tag-action-close-width)',
    height: size === 'default' ? 'var(--epods--tag-default-height)' : 'var(--epods--tag-compact-height)',
    display: 'flex',
    justifyContent: 'center',
    ...paddingSize(
      '0',
      'var(--epods--tag-action-close-padding-right)',
      '0',
      'var(--epods--tag-action-close-padding-left)'
    ),
    ...marginSize('0', '0', '0', 'var(--epods--space-inset-xs2)'),
    borderLeftWidth: props.disabled ? '0' : isOutline ? '1px' : '0',
    borderLeftStyle: isOutline ? 'solid' : 'unset',
    borderLeftColor: props.disabled ? 'var(--epods--color-border-tag-disabled)' : backgroundColors[theme],
    borderTopWidth: isOutline ? '1px' : '0',
    borderTopStyle: isOutline ? 'solid' : 'unset',
    borderTopColor: props.disabled ? 'var(--epods--color-border-tag-disabled)' : borderColors[theme],
    borderBottomWidth: isOutline ? '1px' : '0',
    borderBottomStyle: isOutline ? 'solid' : 'unset',
    borderBottomColor: props.disabled ? 'var(--epods--color-border-tag-disabled)' : borderColors[theme],
    ...BG,
    ...($isFocused ? focusRing : {}),
  };
};

export const tagTextStyles = (props: IDummyProps, size: keyof typeof TSize): StyleObject => {
  const { theme } = props;

  return {
    lineHeight: size === 'default' ? 'var(--epods--tag-default-line-height)' : 'var(--epods--tag-compact-line-height)',
    fontSize: size === 'default' ? 'var(--epods--tag-default-font-size)' : 'var(--epods--tag-compact-font-size)',
    color: props.disabled ? 'var(--epods--color-text-tag-disabled)' : props.textColor || getTextColor(theme),
    fontFamily: 'var(--epods--font-base)',
    fontWeight: '100',
  };
};
