import React, { forwardRef } from 'react';
import { View } from './view';

export const _FileUpload = (props: any, ref: any) => {
	return <View {...props} rootref={ref} />;
};

export const FileUpload = forwardRef(_FileUpload);
