import { StyleObject } from 'styletron-standard';
import { borderColor, borderRadius, marginSize, paddingSize } from '../../Utilities/utils/Theming';

export const snackbarBaseStyles: StyleObject = {
  display: 'inline-flex',
  maxWidth: '100%',
};

export const snackbarBaseStylesInline: StyleObject = {
  display: 'block',
  width: '100%',
};

export const snackbarColor = (
  kind: 'info' | 'positive' | 'warning' | 'negative' | 'phantom' | undefined,
  phantom: boolean
) => {
  if (phantom) {
    return {
      backgroundColor: 'transparent',
      ...borderColor('transparent'),
    };
  }

  if (kind === 'positive') {
    return {
      backgroundColor: 'var(--epods--color-signal-success-bg)',
      ...borderColor('var(--epods--feedback-border-color-success)'),
    };
  } else if (kind === 'warning') {
    return {
      backgroundColor: 'var(--epods--color-signal-warning-bg)',
      ...borderColor('var(--epods--feedback-border-color-warning)'),
    };
  } else if (kind === 'negative') {
    return {
      backgroundColor: 'var(--epods--color-signal-error-bg)',
      ...borderColor('var(--epods--feedback-border-color-error)'),
    };
  } else {
    return {
      backgroundColor: 'var(--epods--color-signal-info-bg)',
      ...borderColor('var(--epods--feedback-border-color-info)'),
    };
  }
};

export const snackbarBaseStyle = (
  kind: 'info' | 'positive' | 'warning' | 'negative' | undefined,
  phantom: boolean,
  displayBlock: boolean
) => {
  return {
    maxWidth: '100%',
    height: 'auto',
    flex: '1',
    ...borderRadius('var(--epods--feddback-border-radius)'),
    borderTopWidth: 'var(--epods--feedback-border-width-top)',
    borderBottomWidth: 'var(--epods--feedback-border-width-bottom)',
    borderLeftWidth: 'var(--epods--feedback-border-width-left)',
    borderRightWidth: 'var(--epods--feedback-border-width-right)',
    borderStyle: 'solid',

    boxShadow: displayBlock ? 'none' : 'var(--epods--feedback-shadow)', // feedback-shadow
    alignItems: 'var(--epods--feedback-align-items)',
    fontFamily: 'var(--epods--font-base)',
    fontSize: 'var(--epods--feedback-text-font-size)',
    lineHeight: 'var(--epods--feedback-static-text-line-height)',
    verticalAlign: 'center',
    zIndex: 'var(--epods--zindex-feedback)' as any,
    ...marginSize('0', '0', '0', '0'),
    ...paddingSize(
      'var(--epods--feedback-body-padding-topBottom)',
      'var(--epods--feedback-body-padding-rightLeft)',
      'var(--epods--feedback-body-padding-topBottom)',
      'var(--epods--feedback-body-padding-rightLeft)'
    ),
    ...snackbarColor(kind, phantom),
  };
};

export const snackbarTitleStyle = {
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
  paddingLeft: 'var(--epods--feedback-link-padding-left)',
  paddingRight: 'var(--epods--feedback-link-padding-right)',
  fontSize: 'var(--epods--feedback-text-font-size)',
  flexShrink: 0,
};
