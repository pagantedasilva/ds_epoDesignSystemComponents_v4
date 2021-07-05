import React from 'react';
import { UploadDoc as Upload } from './UploadDoc';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { DocFeedback as Feedback } from '../../Feedback/storybook/FeedbackDoc';
import { FileUpload } from '..';
// import '@epo/css-framework-fonts/lib/index.min.css';

export default {
	title: 'Form/Upload',
	component: Upload,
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
			<Upload name="defaultUpload" onUpload={onUpload} accept="image/*" url="./upload.php" />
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
			<Upload name="uploadErrorMessage" accept="image/*" maxFileSize={60000} url="./upload.php" />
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
			<Upload name="uploadErrorMessage" accept="image/*" onError={onError} url="//www.example.com" />
			<div style={{ paddingTop: '1.8rem' }}>
				{isUploadError && (
					<Feedback text="" title="Error:" kind="negative">
						<div style={{ minWidth: 580 }}>An error has occurred while uploading the files</div>
					</Feedback>
				)}
			</div>
		</div>
	);
};

export const CustomClear = () => {
	const myRef: any = React.createRef();
	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '70rem' }}>
			<div data-epo="epo-upload" {...{ part: 'epo-upload' }} className="epo-upload">
				<FileUpload
					ref={myRef}
					name="uploadErrorMessage"
					accept="image/*"
					maxFileSize={60000}
					url="./upload.php"
				/>
			</div>
			<button onClick={() => myRef.current.clear()}></button>
		</div>
	);
};
