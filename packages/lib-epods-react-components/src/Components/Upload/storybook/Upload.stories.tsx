import React from 'react';
import { FileUpload } from './UploadDoc';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Feedback } from '../../Feedback';
import { Button } from '../../Button';
import { FileUpload as _FileUpload } from '..';
import { FileUpload as PFileUpload } from 'primereact/fileupload';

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
		<div style={{ display: 'flex', justifyContent: 'center', width: '700px' }}>
			<FileUpload
				name="defaultUpload"
				onUpload={onUpload}
				accept="image/*"
				url="./upload.php"
				multiple={false}
				cancelLabel="heloooo!"
			/>
			<div style={{ paddingTop: '18px' }}>
				{isUploadSuccessFull && (
					<Feedback text="" title="Success:" kind="positive">
						<div style={{ minWidth: '585px' }}>Files uploaded</div>
					</Feedback>
				)}
			</div>
		</div>
	);
};

export const LimitFiles = () => {
	const [isUploadSuccessFull, setIsUploadSuccessFull] = React.useState<any>(false);
	const [hasFiles, setHasFiles] = React.useState<any>(0);
	const [chooseButton, setChooseButton] = React.useState<any>({});
	const [sizeErrorMessage, setSizeErrorMessage] = React.useState<any>(undefined);
	const [summaryErrorMessage, setSummaryErrorMessage] = React.useState<any>(undefined);
	const myRefLimit: any = React.createRef();

	const onUpload = () => {
		setIsUploadSuccessFull(true);
	};

	const onClearHandler = () => {
		setHasFiles(0);
		setSizeErrorMessage(undefined);
		setSummaryErrorMessage(undefined);
		setChooseButton({});
	};

	const onSelectHandler = args => {
		console.log(myRefLimit.current);
		setHasFiles(1);
		setSizeErrorMessage('');
		setSummaryErrorMessage('You can only upload one file');
		setChooseButton({
			className: 'd-none',
		});
		return false;
	};

	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '700px' }}>
			<_FileUpload
				name="defaultUpload"
				onUpload={onUpload}
				accept="image/*"
				url="./upload.php"
				multiple={false}
				onSelect={onSelectHandler}
				onClear={onClearHandler}
				maxFileSize={hasFiles}
				chooseOptions={chooseButton}
				invalidFileSizeMessageDetail={sizeErrorMessage}
				invalidFileSizeMessageSummary={summaryErrorMessage}
				ref={myRefLimit}
			/>
			<div style={{ paddingTop: '18px' }}>
				{isUploadSuccessFull && (
					<Feedback text="" title="Success:" kind="positive">
						<div style={{ minWidth: '585px' }}>Files uploaded</div>
					</Feedback>
				)}
			</div>
		</div>
	);
};

export const BasicUpload = () => {
	const myRefBasic: any = React.createRef();

	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '700px' }}>
			<_FileUpload
				name="defaultUpload"
				accept="image/*"
				url="./upload.php"
				multiple={false}
				mode="basic"
				ref={myRefBasic}
			/>
			<Button className="ml-l" theme="tertiary-phantom" onClick={() => myRefBasic.current.clear()}>
				clear
			</Button>
		</div>
	);
};

export const UploadMaxSizeExceeded = () => {
	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '700px' }}>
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
		<div style={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', width: '700px' }}>
			<FileUpload name="uploadErrorMessage" accept="image/*" onError={onError} url="//www.example.com" />
			<div style={{ paddingTop: '18px' }}>
				{isUploadError && (
					<Feedback text="An error has occurred while uploading the files" title="Error:" kind="negative" />
				)}
			</div>
		</div>
	);
};

export const CustomClear = () => {
	const myRefCustomClear: any = React.createRef();
	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '700px' }}>
			<div>
				<FileUpload
					ref={myRefCustomClear}
					name="uploadErrorMessage"
					accept="image/*"
					maxFileSize={60000}
					url="./upload.php"
				/>
			</div>
			<br />
			<Button onClick={() => myRefCustomClear.current.clear()}>clear</Button>
		</div>
	);
};
