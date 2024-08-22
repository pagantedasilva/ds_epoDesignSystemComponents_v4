import { KIND } from './';
import { borderColor, borderRadius, borderWidth, paddingSize } from '../../Utilities/utils/Theming';
import { Props } from '@storybook/addon-docs/blocks';

export const notificationColor = (kind: KIND[keyof KIND] | undefined, $theme: any) => {
  if (kind === 'positive') {
    return {
      backgroundColor: $theme.notification.notificationPositiveBackground,
      ...borderColor('var(--epods--notification-border-color-success)'),
    };
  } else if (kind === 'warning') {
    return {
      backgroundColor: $theme.notification.notificationWarningBackground,
      ...borderColor('var(--epods--notification-border-color-warning)'),
    };
  } else if (kind === 'negative' || kind === 'corp-error') {
    return {
      backgroundColor: $theme.notification.notificationNegativeBackground,
      ...borderColor('var(--epods--notification-border-color-error)'),
    };
  } else if (kind === 'info') {
    return {
      backgroundColor: $theme.notification.notificationInfoBackground,
      ...borderColor('var(--epods--notification-border-color-info)'),
    };
  } else {
    return {
      backgroundColor: $theme.notification.notificationNeutralBackground,
      ...borderColor('var(--epods--notification-border-color-neutral)'),
    };
  }
};

export const notificationBaseStyle = (
  kind: KIND[keyof KIND] | undefined,
  shadow: boolean | undefined,
  $theme: any,
  onlyText?: boolean
) => {
  return {
    width: 'var(--epods--notification-width)',
    maxWidth: 'var(--epods--notification-maxWidth)',
    fontFamily: 'var(--epods--font-base-semibold)',
    fontSize: 'var(--epods--font-size-p)',
    lineHeight: 'var(--epods--feedback-static-text-line-height)',
    zIndex: 'var(--epods--zindex-notification)' as any,
    borderTopWidth: 'var(--epods--notification-border-width-top)',
    borderBottomWidth: 'var(--epods--notification-border-width-bottom)',
    borderLeftWidth: 'var(--epods--notification-border-width-left)',
    borderRightWidth: 'var(--epods--notification-border-width-right)',
    borderStyle: 'solid',
    ...borderRadius('var(--epods--border-radius)'),

    boxShadow: shadow ? 'var(--epods--box-shadow-forth-bottom)' : 'none',
    ...paddingSize(
      onlyText
        ? $theme.notification.notificationBodyPaddingTopOnlyText
        : $theme.notification.notificationBodyPaddingTop,
      $theme.notification.notificationBodyPaddingRight,
      onlyText
        ? $theme.notification.notificationBodyPaddingBottomOnlyText
        : $theme.notification.notificationBodyPaddingBottom,
      $theme.notification.notificationBodyPaddingLeft
    ),
    ...notificationColor(kind, $theme),

    '@media screen and (min-width: $epo-laptop-xl2)': {
      maxWidth: 'var(--epods--notification-maxWidth)',
    },
  };
};

export const notificationTextStyle = {
  color: 'var(--epods--color-text-primary)',
  margin: 'var(--epods--notification-text-margin)',
  fontSize: 'var(--epods--notification-text-size)',
  lineHeight: 'var(--epods--notification-text-lineHeight)',
  fontWeight: 'var(--epods--notification-text-weight) !important',
  fontFamily: 'var(--epods--notification-text-family) !important',
};

export const notificationTitleStyle = {
  //margin: 'var(--epods--notification-title-margin)',
  color: 'var(--epods--color-text-primary)',
  fontSize: 'var(--epods--notification-title-size)',
  lineHeight: 'var(--epods--notification-title-lineHeight)',
  fontWeight: 'var(--epods--notification-title-weight)',
};

export const notificationActionStyle = {
  marginTop: 'var(--epods--notification-action-margin-top)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'var(--epods--notification-action-justifyContent)',
};

export const notificationLinkStyle = {
  color: 'var(--epods--notification-link-color)',
  fontWeight: 'var(--epods--notification-link-weight) !important',
  lineHeight: 'var(--epods--notification-link-lineHeight)',
  fontSize: 'var(--epods--notification-link-size)',
  position: 'var(--epods--notification-link-position)' as 'static' | 'relative' | 'absolute' | 'sticky' | 'fixed',
  right: 'var(--epods--notification-link-right)',
};

export const notificationExternalLinkStyle = {
  marginRight: 'var(--epods--notification-action-margin-between) !important',
};

export const notificationCloseStyle = {
  color: 'var(--epods--color-text-primary)',
  fill: 'var(--epods--color-text-primary)',
  width: 'var(--epods--notification-closeIcon-size)',
  height: 'var(--epods--notification-closeIcon-size)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginLeft: 'var(--epods--space-inset-xs2)',
};
