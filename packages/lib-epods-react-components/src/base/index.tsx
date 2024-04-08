import { StatefulTooltipProps as BaseUIStatefulTooltipProps } from './tooltip';
import { SelectProps as BaseUISelectProps } from './select';
import { DialogProps as BaseUIDialogProps } from './dialog';

export type SelectProps = BaseUISelectProps;
export type StatefulTooltipProps = BaseUIStatefulTooltipProps;
export type DialogProps = BaseUIDialogProps;

export { Select } from './select';
export { StatefulTooltip } from './tooltip';
export { Dialog as Modal, ModalHeader, ModalBody, ModalFooter } from './dialog';
