import React, { Component, ReactNode } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';
import { CLOSE_SOURCE } from 'baseui/drawer';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocDrawer: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * The select and search controls allow the user to select an option or options.
 *
 * Select menus in Base hover atop of a selection menu while providing a simple list of options. Proper spacing, color, and a check-mark are clear indicators of a selection. Each menu is scrollable, if applicable.
 *
 * Note: by default, id and label are default properties that Select components look for in options array objects. To adapt to custom properties, use the labelKey and valueKey to override the defaults.
 */
export class DocDrawer extends Component<IPropTypes, ISmartState> {
	static defaultProps = {
		size: 'default',
		anchor: 'left',
		isOpen: false,
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * Window side from which the drawer originates from.
	 */
	anchor?: 'top' | 'right' | 'bottom' | 'left';
	/**
	 * Sets whether the Drawer should be displayed by easing in and out.
	 */
	// Not exposed for the moment: animate: boolean
	/**
	 * If true, focus will shift to the first interactive element within the drawer.
	 */
	// Not exposed for the moment: autoFocus: boolean
	/**
	 * Drawer content.
	 */
	children?: ReactNode;
	/**
	 * Whether the drawer should be closeable by the user.
	 */
	closeable?: boolean;
	/**
	 * Determines if the drawer is open.
	 */
	isOpen?: boolean;
	/**
	 * Callback invoked when backdrop is clicked.
	 */
	onBackdropClick?: (event: React.MouseEvent<HTMLElement>) => any;
	/**
	 * A callback that is invoked when the modal will close.
	 */
	onClose?: (args: { closeSource?: CLOSE_SOURCE[keyof CLOSE_SOURCE] }) => any;
	/**
	 * Callback invoked when escape key is pressed.
	 */
	onEscapeKeyDown?: (event: React.KeyboardEvent<HTMLElement>) => any;
	/**
	 * Whether the backdrop should be shown.
	 */
	showBackdrop?: boolean;
	/**
	 * Defines the modal size.
	 */
	size?: 'default' | 'full' | 'auto';
}

export default DocDrawer;
