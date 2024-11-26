import { ISmartProps } from './types';
import { getHTMLAttributes } from '../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { dialogBackdropStyles, dialogCloseIconStyle, dialogDialogStyles, dialogRootStyles } from './styles';
import React from 'react';
import { CloseIconComponent } from '../../Utilities/utils/Theming';
import meta from '../../meta-data.json';
import { StyleObject } from 'src/Themes';

export const overrides = (props: ISmartProps, setNodeRef, dragStyles = {}) => {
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
        return { ...dialogDialogStyles(props), ...dragStyles } as StyleObject;
      },
      props: {
        ref: setNodeRef,
        ...getBaseCustomProps(props),
        ...HTMLAttrs.dataProps,
        ...HTMLAttrs.ariaProps,
        'data-epo': `epo-dialog-modal-${meta.version}`,
        role: 'dialog',
        'aria-modal': (props.isModal ?? true) || undefined,
        'aria-label': props.header || undefined,
      },
    },
    DialogContainer: {
      style: {
        ...dialogBackdropStyles(props.isModal ?? true),
      },
    },
    Close: {
      props: {},
      component: ({ onClick }: any) => {
        return !props.hideHeader ? (
          <CloseIconComponent
            size="large"
            tabIndex={props.isDraggable ? 1 : 0} // Needs 1 or it is not focusable with draggable header
            onClick={onClick}
            style={dialogCloseIconStyle(props.size)}
            disableClearTooltip={props.disableClearTooltip}
          />
        ) : null;
      },
    },
  };
};
