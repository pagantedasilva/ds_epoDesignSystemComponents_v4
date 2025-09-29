import { StyleObject } from 'styletron-react';

export const notificationBodyStyles: StyleObject = {
  color: 'var(--epods--color-text-primary)',
  fontFamily: 'var(--epods--notification-text-family)',
  fontSize: 'var(--epods--notification-text-size)',
  position: 'relative',
};

export const closeIconStyles: StyleObject = {
  position: 'absolute',
  top: 'var(--epods--space-inset-xs2)',
  right: 'var(--epods--space-inset-xs2)',
};

export const stylesOverrides = {
  notificationActionStyle: {
    justifyContent: 'var(--epods--notification-action-button-position)',
    fontSize: 'var(--epods--notification-text-size)',
  },
  titleStyles: {
    paddingTop: 'var(--epods-notification-title-padding-top)',
    fontSize: 'var(--epods--notification-title-size) !important',
  },
};
