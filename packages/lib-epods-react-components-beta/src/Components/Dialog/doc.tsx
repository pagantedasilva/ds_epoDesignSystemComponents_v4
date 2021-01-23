import React, { Component, ReactNode } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { CLOSE_SOURCE, ROLE, SIZE } from 'baseui/modal';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocDialog: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * The select and search controls allow the user to select an option or options.
 *
 * Select menus in Base hover atop of a selection menu while providing a simple list of options. Proper spacing, color, and a check-mark are clear indicators of a selection. Each menu is scrollable, if applicable.
 *
 * Note: by default, id and label are default properties that Select components look for in options array objects. To adapt to custom properties, use the labelKey and valueKey to override the defaults.
 */
export class DocDialog extends Component<IPropTypes, ISmartState> {
	static defaultProps = {};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * Title of the modal
	 */
	header?: string | ReactNode;
	/**
	 * Icon header
	 */
	icon?: string;
	/**
	 * Aternative text for the cancel button
	 */
	cancelButton?: string;
	/**
	 * If exists cancel button will render
	 */
	onCancelButton?: (e?: any) => void;
	/**
	 * Aternative text for the primary button
	 */
	primaryButton?: boolean;
	/**
	 * If exists primary button will render
	 */
	onPrimaryButton?: (e?: any) => void;
	/**
	 * Main body for the dialog
	 */
	children?: React.ReactNode;
	/**
	 * TODO: not working?
	 */
	// closeable?: boolean;
	/**
	 * Set if the dialog is open
	 */
	isOpen?: boolean;
	/**
	 * onClose event
	 */
	onClose?: (args: { closeSource?: CLOSE_SOURCE[keyof CLOSE_SOURCE] }) => any;
	/**
	 * Defines the modal role.
	 */
	role?: 'dialog' | 'alertdialog';
	/**
	 * Defines the modal size.
	 */
	size?: 'full' | undefined;
}

export default DocDialog;
