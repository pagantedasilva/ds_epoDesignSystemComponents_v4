import React from 'react';

import { IDummyProps } from './types';
import { FileUpload, FileUploadProps } from 'primereact/fileupload';

const View = (props: FileUploadProps) => {
	return <FileUpload {...props} />;
};

export default View;
