import React, { Component, ReactNode } from 'react';
import { FormControlState } from 'baseui/form-control';

/**
 * The FormControl component adds a label and caption for its child control. If an error message is passed it renders that message in place of the caption.
 * Note, the FormControl expects a single child component. If that child has an id prop, the label in the form control will assign the htmlFor accordingly
 */
export class DocFormControl extends Component<IPropTypes, FormControlState> {
	static defaultProps = {};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * A caption rendered below the input field.
	 */
	caption?: () => ReactNode;

	/**
	 * Content wrapped by FormControl.
	 */
	children?: ReactNode;

	/**
	 * Displays label in light gray color if true.
	 */
	disabled?: boolean;

	/**
	 * Error state of the input. If an error prop passed it will be rendered in place of caption as an error message.
	 */
	error?: () => ReactNode;

	/**
	 * The id of the related form element. Defaults to the id property of the child, if any.
	 */
	htmlFor?: string;

	/**
	 * A label rendered above the input field.
	 */
	label?: string;

	/**
	 * Positive state of the input. If an error prop passed it will be rendered in place of positive as an error message.
	 */
	positive?: () => ReactNode;

	/**
	 * Add a required indicator at the end of the label.
	 */
	required?: boolean;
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
