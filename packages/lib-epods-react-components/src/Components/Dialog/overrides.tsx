import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { dialogBackdropStyles, dialogCloseIconStyle, dialogDialogStyles, dialogRootStyles } from './styles';
import React from 'react';
import { CloseIconComponent } from '../../Utilities/utils/Theming';
import meta from '../../meta-data.json';

export const overrides = (props: ISmartProps) => {
  const HTMLAttrs = getHTMLAttributes(props);

  return {
    Root: {
      style: () => {
        return {
          ...dialogRootStyles(props),
        };
      },
      props: {
        id: props.id,
        className: props.className,
        'data-epo': `epo-dialog-${meta.version}`,
        part: `epo-dialog-${meta.version}`,
      },
    },
    Dialog: {
      style: () => {
        return dialogDialogStyles(props);
      },
      props: {
        ...getBaseCustomProps(props),
        ...HTMLAttrs.dataProps,
        ...HTMLAttrs.ariaProps,
        'data-epo': `epo-dialog-modal-${meta.version}`,
      },
    },
    DialogContainer: {
      style: {
        ...dialogBackdropStyles,
      },
    },
    Close: {
      props: {},
      component: ({ onClick }) => {
        return !props.hideHeader ? (
          // TODO: REVIEW onHover issue (Warning: Unknown event handler property `onHover`. It will be ignored.)
          <CloseIconComponent
            size="large"
            onClick={onClick}
            style={dialogCloseIconStyle(props.size)}
            disableClearTooltip={props.disableClearTooltip}
          />
        ) : null;
      },
    },
  };
};
