import { StyleObject } from 'styletron-standard';
import { borderColor, borderRadius, borderWidth, marginSize, paddingSize } from '../../Utilities/utils/Theming';
import { KIND } from './types';

export const snackbarBaseStyles: StyleObject = {
  display: 'inline-flex',
  maxWidth: '100%',
};

export const snackbarBaseStylesInline: StyleObject = {
  display: 'block',
  width: '100%',
};

export const snackbarColor = (phantom: boolean, $theme, kind?: keyof typeof KIND): StyleObject => {
  if (phantom) {
    return {
      backgroundColor: $theme.colors.toastPhantomBackground,
      ...borderColor($theme.feedback.borderColorPhantom),
    };
  }

  if (kind === 'positive') {
    return {
      backgroundColor: 'var(--epods--feddback-bg-success)',
      ...borderColor('var(--epods--feddback-border-success)'),
    };
  } else if (kind === 'warning') {
    return {
      backgroundColor: 'var(--epods--feddback-bg-warning)',
      ...borderColor('var(--epods--feddback-border-warning)'),
    };
  } else if (kind === 'negative') {
    return {
      backgroundColor: 'var(--epods--feddback-bg-error)',
      ...borderColor('var(--epods--feddback-border-error)'),
    };
  } else {
    return {
      backgroundColor: 'var(--epods--feddback-bg-info)',
      ...borderColor('var(--epods--feddback-border-info)'),
    };
  }
};

export const snackbarBaseStyle = (
  phantom: boolean,
  displayBlock: boolean,
  $theme,
  kind?: keyof typeof KIND
): StyleObject => {
  return {
    maxWidth: '100%',
    height: 'auto',
    flex: '1',
    ...borderRadius('var(--epods--feddback-border-radius)'),
    ...borderWidth('var(--epods--border-width)'),
    borderStyle: 'solid',

    boxShadow: displayBlock ? 'none' : 'var(--epods--box-shadow-forth-bottom)',
    alignItems: 'var(--epods--feedback-align-items)',
    fontFamily: 'var(--epods--font-base)',
    fontSize: 'var(--epods--feedback-text-font-size)',
    lineHeight: 'var(--epods--feedback-static-text-line-height)',
    verticalAlign: 'center',
    zIndex: 'var(--epods--zindex-feedback)',
    ...marginSize('0', '0', '0', '0'),
    ...paddingSize(
      $theme.feedback.feedbackBodyPaddingTopBottom,
      $theme.feedback.feedbackBodyPaddingRightLeft,
      $theme.feedback.feedbackBodyPaddingTopBottom,
      $theme.feedback.feedbackBodyPaddingRightLeft
    ),
    ...snackbarColor(phantom, $theme, kind),
  };
};

export const snackbarTitleStyle: StyleObject = {
  fontFamily: 'var(--epods--font-base-semibold)',
  fontSize: 'var(--epods--feedback-text-font-size)',
  color: 'var(--epods--color-text-primary)',
  marginRight: 'var(--epods--feedback-title-margin)',
  lineHeight: 'var(--epods--feedback-static-text-line-height)',
  display: 'var(--epods--feedback-title-diaplay-mode)',
};

export const snackbarIconStyle: StyleObject = {
  flexShrink: 0,
  marginRight: '10px',
  color: 'var(--epods--color-text-primary)',
  display: 'flex',
  alighItems: 'center',
  alignSelf: 'var(--epods--feedback-align-items)',
};

export const staticBodyContentStyle: StyleObject = {
  flexShrink: 0,
  color: 'var(--epods--color-text-primary)',
} as any;

export const staticBodyContentStyleBlock = {
  width: '100%',
  justifyContent: 'end',
  display: 'flex',
  margintop: '16px',
};

export const fluidBodyContentStyle: StyleObject = {
  flex: 1,
  fontFamily: 'var(--epods--font-base)',
  fontSize: 'var(--epods--feedback-text-font-size)',
  color: 'var(--epods--color-text-primary)',
  lineHeight: 'var(--epods--feedback-text-line-height)',
  overflow: 'hidden',
};

export const fluidBodyStyle: StyleObject = {
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  color: 'var(--epods--color-text-primary)',
};

export const snackbarBodyStyle: StyleObject = {
  display: 'flex',
  alignItems: 'center',
  color: 'var(--epods--color-text-primary)',
  flexWrap: 'wrap',
} as any;

export const snackbarLinkStyle: StyleObject = {
  color: 'var(--epods--color-signal-info-icon)',
  paddingLeft: 'var(--epods--feedback-link-padding)',
  paddingRight: 'var(--epods--feedback-link-padding)',
  fontSize: 'var(--epods--feedback-text-font-size)',
  flexShrink: 0,
};
