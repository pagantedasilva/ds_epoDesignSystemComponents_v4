import React, { Component, ReactNode } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocTextArea: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * Toggles are used to provide users with multiple options for selection in a series of options. When used as a toggle they allow the user to make a binary choice usually (but not limited) in the form of a yes/no or on/off suggestion. Toggles are often used in product settings or as filter options. When engaged (on), Base Web toggles are colored and when disengaged (off) they’re grey.
 */
export class DocToggle extends Component<IPropTypes> {
	static defaultProps = {
		autoFocus: false,
		type: 'yesno',
		checked: false,
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * If true the component will be focused on the first mount.
	 */
	autoFocus: boolean;
	/**
	 * Renders component in checked state.
	 */
	checked: boolean;
	/**
	 * The React Nodes displayed next to the Toggle.
	 */
	children: ReactNode;
	/**
	 * Renders component in disabled state.
	 */
	disabled: boolean;
	/**
	 * Renders component in error state.
	 */
	error: boolean;
	/**
	 * A ref to access an input element.
	 */
	inputRef: any; // TODO: make tests with that
	/**
	 * Determines how to position the label relative to the Toggle.
	 */
	labelPlacement: 'left' | 'right';
	/**
	 * Text to show inside of the toggle
	 */
	literalType: 'yesno' | 'onoff';
	/**
	 * Name attribute.
	 */
	name: string;
	/**
	 * Called the onBlur event triggers.
	 */
	onBlur: (e?: Event) => void;
	/**
	 * Called when Toggle value is changed.
	 */
	onChange: (e?: Event) => void;
	/**
	 * Called the onFocus event triggers.
	 */
	onFocus: (e?: Event) => void;
	/**
	 * Called when mouseDown triggers.
	 */
	onMouseDown: (e?: Event) => void;
	/**
	 * Called when mouseEnter triggers.
	 */
	onMouseEnter: (e?: Event) => void;
	/**
	 * Called when mouseLeave triggers.
	 */
	onMouseLeave: (e?: Event) => void;
	/**
	 * Renders component in required state.
	 */
	required: boolean;
	/**
	 * Title attribute.
	 */
	title: string;
}
