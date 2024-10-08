import React from 'react';
import { notificationBaseStyle, notificationCloseStyle } from './styles';
import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { CloseButtonComponent } from '../../Utilities/utils/CloseButtonComponent';
import meta from '../../meta-data.json';
import { ToastOverrides } from 'baseui/toast';

export const overrides = (props: ISmartProps): ToastOverrides => {
  const HTMLAttrs = getHTMLAttributes(props);
  const kindNotification = props.theme;
  const { shadow, title, text, link } = props;
  const onlyText = (!title || !text) && !link;

  return {
    Body: {
      style: () => {
        return {
          ...notificationBaseStyle(kindNotification, shadow, onlyText),
        };
      },
      props: {
        'data-epo': `epo-notification-${meta.version}`,
        part: `epo-notification-${meta.version}`,
        className: props.className,
        ...HTMLAttrs.dataProps,
        ...HTMLAttrs.ariaProps,
        ...getBaseCustomProps(props),
        id: props.id,
      },
    },
    InnerContainer: {
      style: {
        width: 'calc(100% - 22px)',
        display: 'flex',
        gap: 'var(--epods--space-inset-s2)',
      },
    },
    CloseIcon: {
      component: (restProps) => (
        <CloseButtonComponent
          disableClearTooltip={props.disableClearTooltip}
          style={notificationCloseStyle}
          {...restProps}
        />
      ),
    },
  };
};
