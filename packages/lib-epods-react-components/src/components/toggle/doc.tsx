import React, { Component, ReactNode } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;
//export const DocTextArea: FC<ISmartProps & withPermissionsProps> = _props => (<></>);

/**
 * Checkboxes are used to provide users with multiple options for selection in a series of options. When used as a toggle they allow the user to make a binary choice usually (but not limited) in the form of a yes/no or on/off suggestion. Toggles are often used in product settings or as filter options. When engaged (on), Base Web toggles are colored and when disengaged (off) they’re grey.
 */
export class DocCheckbox extends Component<IPropTypes> {
	static defaultProps = {
		autoFocus: false,
		labelPlacement: 'right',
		checked: false,
		isIndeterminate: false,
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
	 * The React Nodes displayed next to the checkbox.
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
	 * Indicates indeterminate state for the checkmark. Checked property is ignored.
	 */
	isIndeterminate: boolean;
	/**
	 * Determines how to position the label relative to the checkbox.
	 */
	labelPlacement: 'left' | 'right';
	/**
	 * Name attribute.
	 */
	name: string;
	/**
	 * Called the onBlur event triggers.
	 */
	onBlur: (e?: Event) => void;
	/**
	 * Called when checkbox value is changed.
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
	/**
	 * Add space to the component
	 */
	spacing?:
		| 'space-inset-xs'
		| 'space-inset-s'
		| 'space-inset-m'
		| 'space-inset-l'
		| 'space-inset-xl'
		| 'space-inset-squish-s'
		| 'space-inset-squish-m'
		| 'space-inset-squish-l'
		| 'space-inset-strech-s'
		| 'space-inset-strech-m'
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl';
}
