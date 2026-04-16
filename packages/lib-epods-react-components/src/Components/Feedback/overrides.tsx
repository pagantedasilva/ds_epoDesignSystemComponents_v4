import React from 'react';
import { snackbarBaseStyle } from './styles';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { CloseButtonComponent } from '../../Utilities/utils/CloseButtonComponent';
import meta from '../../meta-data.json';
import { ToastOverrides } from 'baseui/toast';

export const overrides = (props): ToastOverrides => {
  const HTMLAttrs = getHTMLAttributes(props);

  return {
    Body: {
      style: () => {
        return {
          ...snackbarBaseStyle(props.kind, props.phantom, props.displayBlock),
          width: 'auto',
        };
      },
      props: {
        'data-epo': `epo-feedback-${meta.version}`,
        part: `epo-feedback-${meta.version}`,
        ...HTMLAttrs.dataProps,
        ...HTMLAttrs.ariaProps,
        ...getBaseCustomProps(props),
        role: 'alert',
        id: props.id,
      },
    },
    CloseIcon: {
      component: (restProps) => (
        <CloseButtonComponent
          style={{ alignSelf: 'start' }}
          disableClearTooltip={props.disableClearTooltip}
          {...restProps}
        />
      ),
    },
    InnerContainer: {
      style: () => {
        return {
          overflow: 'hidden',
          color: 'var(--epods--color-text-primary)',
        };
      },
    },
  };
};
