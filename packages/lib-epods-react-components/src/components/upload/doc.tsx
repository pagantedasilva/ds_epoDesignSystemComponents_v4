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
