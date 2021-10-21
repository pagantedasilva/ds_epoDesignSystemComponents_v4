import React from 'react';
import { Modal as BaseUIDialog, ModalProps as BaseUIDialogProps } from 'baseui/modal';
import { withOverrides } from '../../../Utilities/hoc/withOverrides';
import { BaseComponentStyling } from './BaseComponentStyling';

const BaseComponentDialog = React.forwardRef((props: BaseUIDialogProps, ref: any) => {
	return <BaseUIDialog ref={ref} {...props} />;
});

export const Dialog = withOverrides<BaseUIDialogProps>(BaseComponentDialog, BaseComponentStyling as any);

export type DialogProps = BaseUIDialogProps;

export { ModalHeader, ModalBody, ModalFooter, ModalButton } from 'baseui/modal';
