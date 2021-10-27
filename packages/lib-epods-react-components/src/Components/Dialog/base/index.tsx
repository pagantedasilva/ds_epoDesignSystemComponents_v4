import React from 'react';
import { Modal as BaseUIDialog, ModalProps as BaseUIDialogProps } from 'baseui/modal';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

const BaseComponentDialog = (props: BaseUIDialogProps) => <BaseUIDialog {...props} />;

export const Dialog = withOverrides<BaseUIDialogProps>(BaseComponentDialog, BaseComponentStyling as any);

export type DialogProps = BaseUIDialogProps;

export { ModalHeader, ModalBody, ModalFooter } from 'baseui/modal';
