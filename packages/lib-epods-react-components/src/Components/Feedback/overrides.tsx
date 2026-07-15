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
          style={{
            alignSelf: 'start',
            display: 'flex',
            alignItems: 'center',
            // Collapse the inline line-box strut so the close button matches the icon height (24px) exactly
            lineHeight: 0,
            paddingLeft: 'var(--epods--feedback-close-padding-x, 0)',
            paddingRight: 'var(--epods--feedback-close-padding-x, 0)',
          }}
          disableClearTooltip={props.disableClearTooltip}
          {...restProps}
        />
      ),
    },
    InnerContainer: {
      style: () => {
        return {
          // `overflow: visible` is required so the focus-ring (a 4px box-shadow
          // applied by Link/CloseButton via focusRing) is not clipped by the
          // BaseWeb Toast inner container. Text truncation is still enforced
          // at the inner content level (`fluidBodyContentStyle`/`fluidBodyStyle`).
          overflow: 'visible',
          color: 'var(--epods--color-text-primary)',
        };
      },
    },
  };
};
