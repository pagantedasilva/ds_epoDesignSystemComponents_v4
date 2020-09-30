import React from 'react';
import { FileUploader } from 'baseui/file-uploader';
import { ThemeProvider } from 'baseui';
import { IDummyProps, ISmartState } from './types';
import { Theme } from '../../themes/epo/index';

const View = (props: IDummyProps) => {
	const { overrides, ...rest } = props;
	return (
		<ThemeProvider theme={Theme}>
			<div className={props.spacing}>
				<FileUploader {...rest} />
			</div>
		</ThemeProvider>
	);
};

export default View;
