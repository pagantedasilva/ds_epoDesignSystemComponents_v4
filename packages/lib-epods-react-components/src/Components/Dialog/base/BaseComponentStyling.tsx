import { IDummyProps } from '../types';
import { getHTMLAttributes } from '../../../Utilities/utils/Funtions/data-aria-attrs';
import { getBaseCustomProps } from '../../../Utilities/types/SharedProps';
import { StyleObject } from 'styletron-react';
import { dialogBackdropStyles, dialogDialogStyles, dialogRootStyles } from '../styles';
import * as meta from '../../../meta-data.json';
import { ModalProps as BaseUIDialogProps } from 'baseui/modal';

export const BaseComponentStyling = (props: BaseUIDialogProps) => {
  const HTMLAttrs = getHTMLAttributes(props);
  return {
    Root: {
      style: () => {
        return {
          ...dialogRootStyles(props),
        };
      },
      props: {
        'data-epo': `epo-dialog-${meta.version}`,
        part: `epo-dialog-${meta.version}`,
      },
    },
    Dialog: {
      style: () => {
        return dialogDialogStyles(props as IDummyProps) as StyleObject;
      },
      props: {
        ...getBaseCustomProps(props),
        ...HTMLAttrs.dataProps,
        ...HTMLAttrs.ariaProps,
      },
    },
    DialogContainer: {
      style: {
        ...dialogBackdropStyles,
      },
    },
    Close: {
      style: {
        color: 'var(--epods--color-text-primary)',
      },
    },
  };
};
