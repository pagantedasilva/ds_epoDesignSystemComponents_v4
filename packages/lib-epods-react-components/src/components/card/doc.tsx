import React, { Component, ReactNode } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocCard: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * The select and search controls allow the user to select an option or options.
 *
 * Select menus in Base hover atop of a selection menu while providing a simple list of options. Proper spacing, color, and a check-mark are clear indicators of a selection. Each menu is scrollable, if applicable.
 *
 * Note: by default, id and label are default properties that Select components look for in options array objects. To adapt to custom properties, use the labelKey and valueKey to override the defaults.
 */
export class DocCard extends Component<IPropTypes, ISmartState> {
	static defaultProps = {
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * Card immage
	 */
	image?: string;
	/**
	 * Header text
	 */
	title?: string;
	/**
	 * Header icon
	 */
	icon?: string;
	/**
	 * Main content of the card
	 */
	children: ReactNode;
	/**
	 * Action button text
	 */
	action?: string;
	/**
	 * Action button onClick event
	 */
	onAction?: (e?: Event) => void;
	/**
	 * id attribute
	 */
	id?: string;

}

export default DocCard;
