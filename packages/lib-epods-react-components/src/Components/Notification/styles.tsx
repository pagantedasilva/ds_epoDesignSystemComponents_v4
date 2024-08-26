import { borderColor, borderRadius, paddingSize } from '../../Utilities/utils/Theming';
import { KIND } from './';

export const notificationColor = (kind: KIND[keyof KIND] | undefined) => {
  if (kind === 'positive') {
    return {
      backgroundColor: 'var(--epods--notification-background-color-positive)',
      ...borderColor('var(--epods--notification-border-color-success)'),
    };
  } else if (kind === 'warning') {
    return {
      backgroundColor: 'var(--epods--notification-background-color-warning)',
      ...borderColor('var(--epods--notification-border-color-warning)'),
    };
  } else if (kind === 'negative' || kind === 'corp-error') {
    return {
      backgroundColor: 'var(--epods--notification-background-color-error)',
      ...borderColor('var(--epods--notification-border-color-error)'),
    };
  } else if (kind === 'info') {
    return {
      backgroundColor: 'var(--epods--notification-background-color-info)',
      ...borderColor('var(--epods--notification-border-color-info)'),
    };
  } else {
    return {
      backgroundColor: 'var(--epods--notification-background-color-neutral)',
      ...borderColor('var(--epods--notification-border-color-neutral)'),
    };
  }
};

export const notificationBaseStyle = (
  kind: KIND[keyof KIND] | undefined,
  shadow: boolean | undefined,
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
      onlyText ? 'var(--epods--notification-body-padding-top-onlyText)' : 'var(--epods--notification-body-padding-top)',
      'var(--epods--notification-body-padding-right)',
      onlyText
        ? 'var(--epods--notification-body-padding-bottom-onlyText)'
        : 'var(--epods--notification-body-padding-bottom)',
      'var(--epods--notification-body-padding-left)'
    ),
    ...notificationColor(kind),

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
