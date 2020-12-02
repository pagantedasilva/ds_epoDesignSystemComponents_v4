import React, { Component } from 'react';
import { ISmartProps, ISmartState } from './types';
import { withPermissionsProps } from '../../hoc/withPermissions';

type PropsType = ISmartProps & withPermissionsProps;

/**
 * The Upload  is an advanced uploader with dragdrop support, multi file uploads, auto uploading, progress tracking and validations.
 *
 * */
export class DocUpload extends Component<IPropTypes, ISmartState> {
	static defaultProps = {
		id: null,
	};

	render() {
		return <></>;
	}
}

interface IPropTypes {
	/**
	 * Unique identifier of the element.
	 */
	id?: string;
	/**
	 * Name of the request parameter to identify the files at backend.
	 */
	name: string; //	null
	/**
	 * Remote url to upload the files.
	 */

	url: string; //	null
	/**
	 * Defines the UI of the component, possible values are "advanced" and "basic".
	 */
	mode: string; //	advanced
	/**
	 * Used to select multiple files at once from file dialog.
	 */
	multiple: boolean; //	false
	/**
	 * Pattern to restrict the allowed file types such as "image/*".
	 */

	accept: string; //	false
	/**
	 * Disables the upload functionality.
	 */
	disabled: boolean; //	false
	/**
	 * When enabled, upload begins automatically after selection is completed.
	 */

	auto: boolean; //	false
	/**
	 * Maximum file size allowed in bytes.
	 */
	maxFileSize: number; //	null
	/**
	 * Summary message of the invalid fize size.
	 * {0}: Invalid file size
	 */
	invalidFileSizeMessageSummary: string;
	/**
	 * Detail message of the invalid fize size.
	 * Maximun upload size is {0}.
	 */
	invalidFileSizeMessageDe: string;
	/**
	 * Inline style of the component.
	 */
	style: string; //	null
	/**
	 * Style class of the component.
	 */
	className: string; //	null
	/**
	 * Cross-site Access-Control requests should be made using credentials such as cookies, authorization headers or TLS client certificates.
	 */
	withCredentials: boolean; //	false
	/**
	 * Width of the image thumbnail in pixels.
	 */
	previewWidth: number; //	50
	/**
	 * Label of the choose button.
	 */
	chooseLabel: string; //	Choose
	/**
	 * Label of the upload button.
	 */
	uploadLabel: string; //	Upload
	/**
	 * Label of the cancel button.
	 */
	cancelLabel: string; //	Cancel
	/**
	 * Whether to use the default upload or a manual implementation defined in uploadHandler callback.
	 */
	customUpload: boolean; //	false
	/**
	 * The template of empty content in container.
	 */
	emptyTemplate: any; //	null

	/**
	 * Callback to invoke before file upload begins to customize the request such as post parameters before the files.
	 */
	onBeforeUpload: ({ xhr: Request, formData: FormData }: any) => any;
	/**
	 * Callback to invoke before file send begins to customize the request such as adding headers.
	 */
	onBeforeSend: ({ xhr: Request, formData: FormData }: any) => any;
	/**
	 * Callback to invoke when file upload is complete.
	 */
	onUpload: ({ xhr: Request, files: [] }: any) => any;
	/**
	 * Callback to invoke if file upload fails.
	 */
	onError: ({ xhr: Request, files: [] }: any) => any;
	/**
	 * Callback to invoke when files in queue are removed without uploading.
	 */
	onClear: () => any;
	/**
	 * Callback to invoke when file upload is complete.
	 */
	onSelect: ({ originalEvent: Request, files: [] }: any) => any;
	/**
	 * Callback to invoke when files are selected.
	 */
	onProgress: ({ originalEvent, event }: any) => any;
	/**
	 * Callback to invoke when a validation file fails.
	 */
	onValidationFail: ({ originalEvent, event }: any) => any;
	/**
	 * Callback to invoke in custom upload mode to upload the files manually.
	 */
	uploadHandler: ({ files: [] }: any) => any;
	/**
	 * Callback to invoke when a file is removed without uploading using clear button of a file.
	 */
	onRemove: ({ originalEvent: Request, file: any }: any) => any;
	/**
	 * Uploads the selected files.
	 */
	upload: () => any;
	/**
	 * Clears the files list.
	 */
	clear: () => any;

	/**
	 * Add space to the component
	 */
	spacing?:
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

export default DocUpload;
