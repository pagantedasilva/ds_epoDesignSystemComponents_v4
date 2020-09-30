import React, { useState, useEffect, Component, FC } from 'react';
import PropTypes from 'prop-types';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;

/**
 * Creates a dropzone for file uploads.
 *
 * Accessibility
 *  "Browse files" has aria-controls="fileupload" set.
 */
export class DocUpload extends Component<IPropTypes, ISmartState> {
	static defaultProps = {};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * Set accepted file types. See https://github.com/okonet/attr-accept for more information
	 */
	accept?: string;
	/**
	 * Sets aria-describedby attribute.
	 */

	'aria-describedby'?: string;
	/**
	 * Disallow clicking on the dropzone container to open file dialog.
	 */

	disableClick?: boolean;
	/**
	 * Renders component in disabled state.
	 */

	disabled?: boolean;
	/**
	 * Error message to be displayed.
	 */

	errorMessage?: string;
	/**
	 * Maximum file size (in bytes).
	 */

	maxSize?: number;
	/**
	 * Minimum file size (in bytes).
	 */

	minSize?: number;
	/**
	 * Allow drag n drop (or selection from the file dialog) of multiple files
	 */

	multiple?: boolean;
	/**
	 * Name attribute.
	 */

	name?: string;
	/**
	 * Called when the onBlur even is triggered.
	 */

	onBlur?: (event: Event) => any;
	/**
	 * Called when the onCancel even is triggered.
	 */

	onCancel?: () => any;
	/**
	 * Called when the onClick even is triggered.
	 */

	onClick?: (event: Event) => any;
	/**
	 * Called when the onDragEnter even is triggered.
	 */

	onDragEnter?: (event: React.DragEvent<HTMLElement>) => any;
	/**
	 * Called when the onDragLeave even is triggered.
	 */

	onDragLeave?: (event: React.DragEvent<HTMLElement>) => any;
	/**
	 * Called when the onDragOver even is triggered.
	 */

	onDragOver?: (event: React.DragEvent<HTMLElement>) => any;
	/**
	 * Called when the onDragStart even is triggered.
	 */

	onDragStart?: (event: React.DragEvent<HTMLElement>) => any;
	/**
	 * Called when the onDrop even is triggered.
	 */

	onDrop?: (accepted: File[], rejected: File[], event: React.SyntheticEvent<HTMLElement, Event>) => any;
	/**
	 * Called when the onDropAccepted even is triggered.
	 */

	onDropAccepted?: (accepted: File[], rejected: File[], event: React.SyntheticEvent<HTMLElement, Event>) => any;
	/**
	 * Called when the onDropRejected even is triggered.
	 */

	onDropRejected?: (accepted: File[], rejected: File[], event: React.SyntheticEvent<HTMLElement, Event>) => any;
	/**
	 * Called when the onFileDialogCancel even is triggered.
	 */

	onFileDialogCancel?: () => any;
	/**
	 * Called when the onFocus even is triggered.
	 */

	onFocus?: (event: React.FocusEvent<HTMLElement>) => any;
	/**
	 * Called when the onKeyDown even is triggered.
	 */

	onKeyDown?: (event: React.KeyboardEvent<HTMLElement>) => any;
	/**
	 * Called when the onRetry even is triggered.
	 */

	onRetry?: () => any;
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
