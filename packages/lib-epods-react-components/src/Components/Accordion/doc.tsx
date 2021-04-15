import React, { Component, ReactNode } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocTextArea: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * Accordions display a list of high-level options that can expand/contract to reveal more detailed information.
 *
 * Accessibility
 *    - tab, shift + tab - to switch between panels.
 *    - space or enter - when focus is on the accordion panel header it will toggle (expand or collapse) the currently focused panel.
 */
export class DocAccordion extends Component<IPropTypes, ISmartState> {
	static defaultProps = {
		disabled: false,
		accordion: true,
		renderPanelContent: false,
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * An array of Panel components.
	 */
	children: ReactNode;
	/**
	 * Renders component in disabled state.
	 */
	disabled?: boolean;
	/**
	 * Called when a panel is expanded.
	 */
	onChange?: Event;
	/**
	 * If false many panels can be opened at the same time
	 */
	accordion?: boolean;
	/**
	 * The content of the panes are rendered even when they are colapsed
	 */
	renderPanelContent?: boolean;
	/**
	 * Id attribute value to be added to the input element and as a label's for attribute value.
	 */
	id?: string;
	/**
	 * Name attribute.
	 */
	name?: string;
}

export default DocAccordion;
