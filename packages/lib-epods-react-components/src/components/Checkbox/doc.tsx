import React, { Component, ReactNode } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../Utilities/hoc/withPermissions';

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

export interface IPropTypes {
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
		| 'space-stack-xs'
		| 'space-stack-s'
		| 'space-stack-m'
		| 'space-stack-l'
		| 'space-stack-xl'
		| 'space-inline-xs'
		| 'space-inline-s'
		| 'space-inline-m'
		| 'space-inline-l'
		| 'space-inline-xl'
		| 'm-0'
		| 'm-xs'
		| 'm-s'
		| 'm-m'
		| 'm-l'
		| 'm-xl'
		| 'm-auto'
		| 'mx-0'
		| 'mx-xs'
		| 'mx-s'
		| 'mx-m'
		| 'mx-l'
		| 'mx-xl'
		| 'mx-auto'
		| 'my-0'
		| 'my-xs'
		| 'my-s'
		| 'my-m'
		| 'my-l'
		| 'my-xl'
		| 'my-auto'
		| 'mt-0'
		| 'mt-xs'
		| 'mt-s'
		| 'mt-m'
		| 'mt-l'
		| 'mt-xl'
		| 'mt-auto'
		| 'mr-0'
		| 'mr-xs'
		| 'mr-s'
		| 'mr-m'
		| 'mr-l'
		| 'mr-xl'
		| 'mr-auto'
		| 'mb-0'
		| 'mb-xs'
		| 'mb-s'
		| 'mb-m'
		| 'mb-l'
		| 'mb-xl'
		| 'mb-auto'
		| 'ml-0'
		| 'ml-xs'
		| 'ml-s'
		| 'ml-m'
		| 'ml-l'
		| 'ml-xl'
		| 'ml-auto'
		| 'm-n-xs'
		| 'm-n-s'
		| 'm-n-m'
		| 'm-n-l'
		| 'm-n-xl'
		| 'mx-n-xs'
		| 'mx-n-s'
		| 'mx-n-m'
		| 'mx-n-l'
		| 'mx-n-xl'
		| 'my-n-xs'
		| 'my-n-s'
		| 'my-n-m'
		| 'my-n-l'
		| 'my-n-xl'
		| 'mt-n-xs'
		| 'mt-n-s'
		| 'mt-n-m'
		| 'mt-n-l'
		| 'mt-n-xl'
		| 'mr-n-xs'
		| 'mr-n-s'
		| 'mr-n-m'
		| 'mr-n-l'
		| 'mr-n-xl'
		| 'mb-n-xs'
		| 'mb-n-s'
		| 'mb-n-m'
		| 'mb-n-l'
		| 'mb-n-xl'
		| 'ml-n-xs'
		| 'ml-n-s'
		| 'ml-n-m'
		| 'ml-n-l'
		| 'ml-n-xl';
}
