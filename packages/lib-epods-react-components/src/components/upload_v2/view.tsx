import React from 'react';

import { IDummyProps } from './types';
import { FileUpload, FileUploadProps } from 'primereact/fileupload';
import './styles-custom.scss';

const View = (props: FileUploadProps) => {
	return <FileUpload {...props} />;
};

export default View;
