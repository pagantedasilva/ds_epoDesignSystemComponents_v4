import { KIND } from './';
import { borderColor, borderRadius, borderWidth, paddingSize } from '../../Utilities/utils/Theming';
import { StyleObject } from 'styletron-standard';
import React from 'react';

export const notificationColor = ($theme, kind?: KIND): StyleObject => {
  if (kind === 'positive') {
    return {
      backgroundColor: $theme.notification.notificationPositiveBackground,
      ...borderColor($theme.notification.borderColorPositive),
    };
  } else if (kind === 'warning') {
    return {
      backgroundColor: $theme.notification.notificationWarningBackground,
      ...borderColor($theme.notification.borderColorWarning),
    };
  } else if (kind === 'negative') {
    return {
      backgroundColor: $theme.notification.notificationNegativeBackground,
      ...borderColor($theme.notification.borderColorNegative),
    };
  } else if (kind === 'info') {
    return {
      backgroundColor: $theme.notification.notificationInfoBackground,
      ...borderColor($theme.notification.borderColorInfo),
    };
  } else {
    return {
      backgroundColor: $theme.notification.notificationNeutralBackground,
      ...borderColor($theme.notification.borderColorNeutral),
    };
  }
};

export const notificationBaseStyle = ($theme, kind?: KIND, shadow?: boolean): StyleObject => {
  return {
    width: 'fit-content',
    maxWidth: '369px',
    fontFamily: 'var(--epods--font-base-semibold)',
    fontSize: 'var(--epods--font-size-p)',
    lineHeight: 'var(--epods--feedback-static-text-line-height)',
    zIndex: 'var(--epods--zindex-notification)',
    ...borderWidth('var(--epods--border-width)'),
    borderStyle: 'solid',
    ...borderRadius('var(--epods--border-radius)'),

    boxShadow: shadow ? 'var(--epods--box-shadow-forth-bottom)' : 'none',
    ...paddingSize(
      $theme.notification.notificationBodyPaddingTopBottom,
      $theme.notification.notificationBodyPaddingRight,
      $theme.notification.notificationBodyPaddingTopBottom,
      $theme.notification.notificationBodyPaddingLeft
    ),
    ...notificationColor($theme, kind),

    '@media screen and (min-width: $epo-laptop-xl2)': {
      maxWidth: '375px',
    },
  };
};

export const notificationTextStyle: React.CSSProperties = {
  color: 'var(--epods--color-text-primary)',
};

export const notificationActionStyle: React.CSSProperties = {
  marginTop: 'var(--epods--notification-action-margin-top)',
  display: 'flex',
  alignItems: 'center',
};

export const notificationExternalLinkStyle: StyleObject = {
  marginRight: 'var(--epods--notification-action-margin-between) !important',
};

export const notificationCloseStyle: StyleObject = {
  color: 'var(--epods--color-text-primary)',
  fill: 'var(--epods--color-text-primary)',
  width: '24px',
  height: '24px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginLeft: 'var(--epods--space-inset-xs2)',
};
