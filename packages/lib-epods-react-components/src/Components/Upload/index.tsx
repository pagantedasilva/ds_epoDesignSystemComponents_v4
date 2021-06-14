import React, { forwardRef } from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type FileUploadProps = ISmartProps;
export const FileUpload = React.forwardRef((props: FileUploadProps, ref: any) => {
	return <View {...props} rootref={ref} />;
});
