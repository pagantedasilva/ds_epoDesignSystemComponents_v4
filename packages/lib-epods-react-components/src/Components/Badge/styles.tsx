import { StyleObject } from 'styletron-react';
import { borderColor as bColor, borderWidth as bWidth } from '../../Utilities/utils/Theming';
import { IBadgeProps, TBadgeColors, TSize } from './types';

type BadgeProps = Omit<IBadgeProps, 'css'>;

const paddingSize = {
  default: 'var(--epods--badge-default-paddingX)',
  compact: 'var(--epods--badge-compact-paddingX)',
  large: 'var(--epods--badge-large-paddingX)',
};

const generateTheme = (colorVariant: string) => ({
  borderStyle: 'solid',
  borderColor: `var(--epods--color-border-badge-${colorVariant})`,
  borderWidth: 'var(--epods--border-width)',
  borderRadius: 'var(--epods--border-radius)',
  disabledBorderColor: `var(--epods--color-border-badge-${colorVariant}-disabled)`,
  backgroundColor: `var(--epods--color-bg-badge-${colorVariant})`,
  disabledBackgroundColor: `var(--epods--color-bg-badge-${colorVariant}-disabled)`,
  textColor: `var(--epods--color-text-badge-${colorVariant})`,
  disabledTextColor: `var(--epods--color-text-badge-${colorVariant}-disabled)`,
});

const themeColors = [
  'green',
  'red',
  'blue',
  'grey',
  'lightindigo',
  'lightpurple',
  'lightblue',
  'lightneutral',
  'lightamber',
  'outline',
] as const;

type ThemeColor = (typeof themeColors)[number];
type ThemeObject = ReturnType<typeof generateTheme>;

const generatedThemes = themeColors.reduce(
  (acc, color) => {
    acc[color] = generateTheme(color);
    return acc;
  },
  {} as Record<ThemeColor, ThemeObject>
);

const themes: Record<string, Partial<ThemeObject>> = {
  ...generatedThemes,
  default: generatedThemes.grey,
  light: { backgroundColor: 'var(--epods--color-corporate-cool-grey-29)' },
  dark: { backgroundColor: 'var(--epods--color-corporate-neutral-white)' },
  info: { backgroundColor: 'var(--epods--color-signal-info-icon)' },
  warning: { backgroundColor: 'var(--epods--color-corporate-warning)' },
  error: { backgroundColor: 'var(--epods--color-corporate-error)' },
  success: { backgroundColor: 'var(--epods--color-corporate-success)' },
};

const themeSelector = (
  _disabled: boolean,
  theme: keyof typeof TBadgeColors,
  size: TSize,
  rest: BadgeProps
): StyleObject => {
  const _borderColor = _disabled
    ? { ...bColor(rest.disabledBorderColor ?? themes[theme].disabledBorderColor ?? 'transparent') }
    : { ...bColor(rest.borderColor ?? themes[theme].borderColor ?? 'transparent') };

  const _color = _disabled
    ? { color: rest.disabledTextColor || themes[theme].disabledTextColor }
    : { color: rest.textColor || themes[theme].textColor };

  const _background = _disabled
    ? { backgroundColor: rest.disabledBackgroundColor || themes[theme].disabledBackgroundColor }
    : { backgroundColor: rest.backgroundColor || themes[theme].backgroundColor };

  const _borderRadius = {
    square: '0px',
    rounded: '4px',
    'rounded-sm': '2px',
    'rounded-lg': '6px',
    pill: '14px',
  };

  const _fontSize = size === 'default' ? 'default' : 'compact';
  // No mandatory at theme level
  const _fontSizeFinal = rest.fontSize
    ? 'var(--epods--badge-' + rest.fontSize + '-font-size)'
    : 'var(--epods--badge-' + _fontSize + '-font-size)';
  // No mandatory at theme level
  const _fontWeightFinal = rest.fontWeight
    ? 'var(--epods--font-base-' + rest.fontWeight + ')'
    : 'var(--epods--font-base-semibold)';

  const customRadius = rest.borderRadius ? (_borderRadius[rest.borderRadius] ?? rest.borderRadius) : undefined;

  return {
    borderStyle: rest.borderStyle || themes[theme].borderStyle,
    borderRadius: rest.borderRadius ? customRadius : themes[theme].borderRadius,
    ...bWidth(rest.borderWidth || themes[theme].borderWidth || '0'),
    ..._borderColor,
    ..._color,
    ..._background,
    fontSize: _fontSizeFinal,
    fontFamily: _fontWeightFinal,
  };
};

export const BadgeStyles = (
  theme: keyof typeof TBadgeColors | 'default',
  size: TSize,
  rest: BadgeProps,
  disabled = false
): StyleObject => {
  const _paddingSize = paddingSize[size] ?? paddingSize['default'];
  return {
    ...themeSelector(disabled, theme, size, rest),
    textAlign: 'center',
    display: 'inline-flex',
    alignItems: 'center',
    paddingRight: _paddingSize,
    paddingLeft: _paddingSize,
    height: size === 'default' ? 'var(--epods--badge-default-height)' : 'var(--epods--badge-compact-height)',
    lineHeight:
      size === 'default' ? 'var(--epods--badge-default-line-height)' : 'var(--epods--badge-compact-line-height)',
    minWidth: size === 'default' ? 'var(--epods--badge-default-min-width)' : 'var(--epods--badge-compact-min-width)',
  };
};

/** Notification Badge */

const dotRadius = {
  // NOTE: Sizes are [10,8,6,4] +2px for border
  large: '12px',
  default: '10px',
  compact: '8px',
  mini: '6px',
};

export const NotificationBadgeStyles = (size: TSize, backgroundColor?: string) => {
  const _dotRadius = dotRadius[size] ?? dotRadius['default'];
  return {
    backgroundColor: backgroundColor,
    border: '1px solid var(--epods--color-bg)',
    borderRadius: '50%',
    display: 'block',
    height: _dotRadius,
    width: _dotRadius,
  };
};
