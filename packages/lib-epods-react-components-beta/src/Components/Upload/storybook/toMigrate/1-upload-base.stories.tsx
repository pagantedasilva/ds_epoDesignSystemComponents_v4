import React from 'react';
import { FileUpload } from '../../';
import { storiesOf } from '@storybook/react';

export default {
	title: 'toMigrate/FileUpload',
	component: FileUpload,
};

const invoiceUploadHandler = ({ files }) => {
	const [file] = files;
	console.log('file :: ', file);
	const fileReader = new FileReader();
	console.log('fileReader :: ', fileReader);
	fileReader.onload = e => {
		//uploadInvoice(e.target.result);
		console.log('fileReader.onload :: ', e);
	};
	fileReader.readAsDataURL(file);
};
storiesOf('ToMigrate/Information/FileUpload', module)
	.addParameters({
		info: { disable: true, propTables: [FileUpload], inline: false },
	})
	.add('FileUpload base', () => (
		<>
			<FileUpload accept=".pdf" name="demo" url="./upload.php" maxFileSize={1000000}></FileUpload>
		</>
	));

storiesOf('ToMigrate/Information/FileUpload', module)
	.addParameters({
		info: { disable: true, propTables: [FileUpload], inline: false },
	})
	.add('FileUpload auto', () => (
		<>
			<FileUpload
				accept=".pdf"
				name="demo"
				url="./"
				customUpload={true}
				maxFileSize={1000000}
				auto
				uploadHandler={invoiceUploadHandler}
			></FileUpload>
		</>
	));
