import { StyleObject } from 'styletron-react';
import {
  borderColor,
  borderRadius,
  borderStyle,
  borderWidth,
  marginSize,
  paddingSize,
} from '../../Utilities/utils/Theming';
import { IDummyProps } from './types';
import { ConfigurationOverride } from 'baseui/helpers/overrides';

const COLOR_BORDER_LIGHT = 'var(--epods--color-border-light)';
const COLOR_BG = 'var(--epods--color-bg)';
const COLOR_TEXT_DS_DARK = 'var(--epods--color-text-ds-dark)';
const BORDER_RADIUS_SM = 'var(--epods--border-radius-sm)';
const BORDER_RADIUS_LG = 'var(--epods--border-radius-lg)';
const SPACE_INSET_M = 'var(--epods--space-inset-m)';

const PRESET_ROUNDERS = ['rounded', 'rounded-0', 'rounded-sm', 'rounded-lg'];
const PRESET_FIRST_ROUNDERS = ['rounded-first', 'rounded-sm-first', 'rounded-lg-first'];
const PRESET_LAST_ROUNDERS = ['rounded-last', 'rounded-sm-last', 'rounded-lg-last'];

const roundersHeader: { [key: string]: string } = {
  rounded: 'var(--epods--panel-header_border-radius)',
  'rounded-sm': BORDER_RADIUS_SM,
  'rounded-lg': BORDER_RADIUS_LG,
  'rounded-0': '0px',
  'rounded-first': 'var(--epods--border-radius)',
  'rounded-sm-first': BORDER_RADIUS_SM,
  'rounded-lg-first': BORDER_RADIUS_LG,
};

const roundersContent: { [key: string]: string } = {
  rounded: 'var(--epods--panel-border-radius)',
  'rounded-sm': BORDER_RADIUS_SM,
  'rounded-lg': BORDER_RADIUS_LG,
  'rounded-0': '0px',
  'rounded-last': 'var(--epods--border-radius)',
  'rounded-sm-last': BORDER_RADIUS_SM,
  'rounded-lg-last': BORDER_RADIUS_LG,
};

const sizes: { [key: string]: string } = {
  mini: 'var(--epods--panel-header-hpadding-mini)',
  compact: 'var(--epods--panel-header-hpadding-compact)',
  default: 'var(--epods--panel-header-hpadding-default)',
  large: 'var(--epods--panel-header-hpadding-large)',
};

const InputContainerError: StyleObject = {
  ...borderColor('var(--epods--color-signal-error-border)'),
  backgroundColor: 'var(--epods--color-signal-error-bg)',
};

const InputContainerWarning: StyleObject = {
  ...borderColor('var(--epods--color-signal-warning-border)'),
  backgroundColor: 'var(--epods--color-signal-warning-bg)',
};

const InputContainerPositive: StyleObject = {
  ...borderColor('var(--epods--color-signal-success-border)'),
  backgroundColor: 'var(--epods--color-signal-success-bg)',
};

const InputContainerInfo: StyleObject = {
  ...borderColor('var(--epods--color-signal-info-border)'),
  backgroundColor: 'var(--epods--color-signal-info-bg)',
};

const InputContainerNeutral: StyleObject = {
  backgroundColor: COLOR_BG,
  ...borderColor('var(--epods--color-border)'),
};
const InputContainerDefault: StyleObject = {
  backgroundColor: 'var(--epods--color-bg-second-elevation)',
  ...borderColor(COLOR_BORDER_LIGHT),
};
const InputContainerPhantom: StyleObject = {
  backgroundColor: 'transparent',
  ...borderColor('none'),
};

const getFirstPresetRounders = (rounded: keyof typeof roundersHeader) => ({
  borderTopLeftRadius: roundersHeader[rounded],
  borderTopRightRadius: roundersHeader[rounded],
  borderBottomRightRadius: '0px',
  borderBottomLeftRadius: '0px',
});
const getLastPresetRounders = (rounded: keyof typeof roundersContent) => ({
  borderTopLeftRadius: '0px',
  borderTopRightRadius: '0px',
  borderBottomRightRadius: roundersContent[rounded],
  borderBottomLeftRadius: roundersContent[rounded],
});

const themes: { [key: string]: StyleObject } = {
  default: InputContainerDefault,
  neutral: InputContainerNeutral,
  positive: InputContainerPositive,
  negative: InputContainerError,
  info: InputContainerInfo,
  warning: InputContainerWarning,
  phantom: InputContainerPhantom,
};

export const PanelContainerStyles = ({
  rounded = 'rounded-0',
  theme = 'default',
  secondLevel,
  hideShadow,
  hideBorder,
  hideBorderTop,
  hideBorderBottom,
  hideBorderRight,
  hideBorderLeft,
  hideSeparator,
}: IDummyProps): ConfigurationOverride => {
  const isPresetRounders = PRESET_ROUNDERS.includes(rounded);
  const isPresetLastRounders = PRESET_LAST_ROUNDERS.includes(rounded);
  const isPresetFirstRounders = PRESET_FIRST_ROUNDERS.includes(rounded);

  const getRoundersDefinition = () => {
    if (theme === 'phantom') return borderRadius('0px');
    if (isPresetRounders) return borderRadius(roundersContent[rounded]);
    if (isPresetFirstRounders) return getFirstPresetRounders(rounded);
    if (isPresetLastRounders) return getLastPresetRounders(rounded);
    return borderRadius(rounded);
  };
  const roundersDefinition = getRoundersDefinition();
  const isPresetTheme = ['default', 'neutral', 'positive', 'negative', 'info', 'warning', 'phantom'].includes(theme);
  const themeDefinition = isPresetTheme ? themes[theme] : themes['default'];

  const _shadow =
    hideShadow || theme == 'phantom'
      ? {
          boxShadow: 'none',
        }
      : {
          boxShadow: '0px 2px 4px rgba(94, 124, 143, 0.15)',
        };
  const getSecondLevelBorder = () => ({
    ...borderStyle('solid'),
    borderTopWidth: hideBorderTop ? '0' : '1px',
    borderRightWidth: '0',
    borderBottomWidth: hideBorderBottom ? '0' : '1px',
    borderLeftWidth: '0',
  });

  const getHiddenBorder = () => ({
    ...borderWidth('0px'),
  });

  const getPhantomBorder = () => ({
    ...borderWidth('0px'),
    borderColor: COLOR_BORDER_LIGHT,
    borderBottomWidth: hideSeparator ? '0' : '1px',
  });

  const getDefaultBorder = () => ({
    ...borderStyle('solid'),
    borderTopWidth: hideBorderTop ? '0' : '1px',
    borderBottomWidth: hideBorderBottom ? '0' : '1px',
    borderRightWidth: hideBorderRight ? '0' : '1px',
    borderLeftWidth: hideBorderLeft ? '0' : '1px',
  });

  const getBorder = () => {
    if (secondLevel) return getSecondLevelBorder();
    if (hideBorder) return getHiddenBorder();
    if (theme === 'phantom') return getPhantomBorder();
    return getDefaultBorder();
  };

  const _border = getBorder();
  return {
    style: () => {
      return {
        ..._border,
        ..._shadow,
        ...roundersDefinition,
        ...themeDefinition,
        backgroundColor: 'transparent',
      };
    },
  };
};

export const panelContentStyles = ({ rounded = 'rounded-0', contentBackground }: IDummyProps) => {
  const isPresetRounders = [...PRESET_ROUNDERS, ...PRESET_LAST_ROUNDERS].includes(rounded);
  const roundersDefinition = isPresetRounders ? roundersContent[rounded] : rounded;

  return {
    style: () => {
      return {
        ...paddingSize('0', '0', '0', '0'),
        borderBottomRightRadius: roundersDefinition,
        borderBottomLeftRadius: roundersDefinition,
        transitionDuration: '0s',
        backgroundColor: contentBackground || COLOR_BG,
        color: COLOR_TEXT_DS_DARK,
      };
    },
  };
};

export const verticalDividerStyles = {
  width: '1px',
  backgroundColor: COLOR_BORDER_LIGHT,
};
export const verticalDividerWrapperStyles = {
  width: SPACE_INSET_M,
  minWidth: SPACE_INSET_M,
};

export const contentStyles = ({
  rounded = 'rounded-0',
  size = 'default',
  theme,
  transparentContent,
  hideSeparator,
  hideHorizontalSpacing,
  hideVerticalSpacing,
}: IDummyProps): StyleObject => {
  const isPhantom = theme === 'phantom';

  const _separator =
    isPhantom || hideSeparator
      ? {
          borderTopWidth: '0px',
        }
      : {
          borderTopColor: COLOR_BORDER_LIGHT,
          borderTopStyle: 'solid',
          borderTopWidth: '1px',
        };
  const horizontalSpacing = hideHorizontalSpacing ? '0' : SPACE_INSET_M;
  const verticalSpacing = hideVerticalSpacing ? '0' : SPACE_INSET_M;

  return {
    ...marginSize('0', '0', '0', '0'),
    ...paddingSize(
      hideSeparator || isPhantom ? '0' : verticalSpacing,
      isPhantom ? '0px' : horizontalSpacing,
      verticalSpacing,
      isPhantom ? '0px' : horizontalSpacing
    ),
    ..._separator,
    color: 'var(--epods--color-primary)',
    fontFamily: 'var(--epods--font-base)',
    fontSize: 'var(--epods--font-size-h6)',
    fontWeight: 'normal', // reset
    lineHeight: 'var(--epods--line-height-p)',
    backgroundColor: transparentContent && 'transparent',
  } as StyleObject;
};

export const panelHeaderStyles = ({
  rounded = 'rounded-0',
  size = 'default',
  secondLevel,
  theme,
  hideHorizontalSpacing,
  headerBackground,
  chevronPlacement,
}: IDummyProps): any => {
  const isPresetRounders = PRESET_ROUNDERS.includes(rounded);
  const isPresetLastRounders = PRESET_LAST_ROUNDERS.includes(rounded);
  const isPresetFirstRounders = PRESET_FIRST_ROUNDERS.includes(rounded);

  const getRoundersDefinition = () => {
    if (isPresetRounders) return borderRadius(roundersContent[rounded]);
    if (isPresetFirstRounders) return getFirstPresetRounders(rounded);
    if (isPresetLastRounders) return getLastPresetRounders(rounded);
    return borderRadius(rounded);
  };
  const roundersDefinition = getRoundersDefinition();

  const roundedDefinitionsOpen = (expanded) => {
    if (expanded) {
      return { ...roundersDefinition, borderBottomRightRadius: '0', borderBottomLeftRadius: '0' };
    }
    return roundersDefinition;
  };

  const isPresetSizes = ['mini', 'compact', 'default', 'large'].includes(size);
  const sizesDefinition = isPresetSizes ? sizes[size] : sizes['default'];
  const getHorizontalSpacing = () => {
    if (hideHorizontalSpacing || theme === 'phantom') {
      return '0';
    }
    if (size === 'large') {
      return sizes.default;
    }
    return SPACE_INSET_M;
  };

  const getHeaderBackground = () => {
    if (secondLevel) {
      return 'rgba(255, 255, 255, 0.5)';
    }
    return headerBackground || COLOR_BG;
  };

  return {
    style: ({ $isFocused, $expanded, ...rest }) => {
      return {
        color: secondLevel ? 'var(--epods--color-text-button-tertiary)' : COLOR_TEXT_DS_DARK,
        fontSize:
          secondLevel || size === 'mini'
            ? 'var(--epods--subpanel-header_text-size)'
            : 'var(--epods--panel-header_text-size)',
        ...borderWidth('0'),
        lineHeight:
          size === 'mini' ? 'var(--epods--panel-header_text-height-mini)' : 'var(--epods--panel-header_text-height)',
        justifyContent: chevronPlacement === 'right' ? 'space-between' : 'flex-end',
        flexFlow: chevronPlacement === 'right' ? 'row' : 'row-reverse',
        ...roundedDefinitionsOpen($expanded),
        backgroundColor: getHeaderBackground(),
        ...paddingSize(sizesDefinition, getHorizontalSpacing(), sizesDefinition, getHorizontalSpacing()),
        ':hover': {
          color: COLOR_TEXT_DS_DARK,
        },
        ':focus': {
          outline: '2.01px solid var(--epods--color-border-focus) !important',
          outlineOffset: '0 !important',
          // Raise the focused header so its outline paints above adjacent
          // (e.g. sticky) headers instead of being covered by their background.
          // Only takes effect when the header is positioned (sticky/relative).
          zIndex: 1, // No DS variable available for stacking order
        },
      };
    },
  };
};
