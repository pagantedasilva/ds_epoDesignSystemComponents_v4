import React from 'react';
import { ISmartProps } from './types';
import { View } from './view';

export type FileUploadProps = Omit<ISmartProps, 'css'>;
export const FileUpload = React.forwardRef((props: FileUploadProps, ref: any) => {
  return <View {...props} rootref={ref} />;
});
