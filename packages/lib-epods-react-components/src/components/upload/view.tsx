import React from 'react';
import { FileUploader } from 'baseui/file-uploader';
import { ThemeProvider } from 'baseui';
import { IDummyProps, ISmartState } from './types';
import { Theme } from '../../themes/epo/index';

const View = (props: IDummyProps) => {
	return (
		<ThemeProvider theme={Theme}>
			<FileUploader
				onCancel={props.onCancel}
				onRetry={props.onRetry}
				onDrop={props.onDrop}
				// progressAmount is a number from 0 - 100 which indicates the percent of file transfer completed
				progressAmount={props.progressAmount}
				progressMessage={props.progressAmount ? `Uploading... ${props.progressAmount}% of 100%` : ''}
				errorMessage={props.errorMessage}
			/>
		</ThemeProvider>
	);
};

export default View;
