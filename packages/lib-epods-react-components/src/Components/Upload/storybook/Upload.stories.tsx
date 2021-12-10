import React from 'react';
import { FileUpload } from './UploadDoc';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Feedback } from '../../Feedback';
import { FileUpload as _FileUpload } from '..';

export default {
	title: 'Form/Upload',
	component: FileUpload,
	argTypes: {
		...getStorybookBaseTableConfig,
	},
	parameters: {
		docs: {
			source: {},
			description: {
				component: '',
			},
		},
	},
};

export const Default = () => {
	const [isUploadSuccessFull, setIsUploadSuccessFull] = React.useState<any>(false);

	const onUpload = () => {
		setIsUploadSuccessFull(true);
	};

	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '70rem' }}>
			<FileUpload name="defaultUpload" onUpload={onUpload} accept="image/*" url="./upload.php" />
			<div style={{ paddingTop: '1.8rem' }}>
				{isUploadSuccessFull && (
					<Feedback text="" title="Success:" kind="positive">
						<div style={{ minWidth: '58.5rem' }}>Files uploaded</div>
					</Feedback>
				)}
			</div>
		</div>
	);
};

export const UploadMaxSizeExceeded = () => {
	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '70rem' }}>
			<FileUpload name="uploadErrorMessage" accept="image/*" maxFileSize={60000} url="./upload.php" />
		</div>
	);
};

export const UploadWithError = () => {
	const [isUploadError, setIsUploadError] = React.useState<any>(false);

	const onError = () => {
		setIsUploadError(true);
	};

	return (
		<div style={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', width: '70rem' }}>
			<FileUpload name="uploadErrorMessage" accept="image/*" onError={onError} url="//www.example.com" />
			<div style={{ paddingTop: '1.8rem' }}>
				{isUploadError && (
					<Feedback text="An error has occurred while uploading the files" title="Error:" kind="negative" />
				)}
			</div>
		</div>
	);
};

export const CustomClear = () => {
	const myRef: any = React.createRef();
	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '70rem' }}>
			{/* <div data-epo="epo-upload" {...{ part: 'epo-upload' }} className="epo-upload"> // TODO: review v3.0 */}
				<FileUpload
					ref={myRef}
					name="uploadErrorMessage"
					accept="image/*"
					maxFileSize={60000}
					url="./upload.php"
				/>
			{/* </div> */}
			<button onClick={() => myRef.current.clear()}></button>
		</div>
	);
};
