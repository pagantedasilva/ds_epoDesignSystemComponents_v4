import React from 'react';
import { FileUpload as FileUploadBase, FileUploadProps } from '@epo/epods-react-components/lib/Components/Upload';

export type { FileUploadProps } from '@epo/epods-react-components/lib/Components/Upload';

export const FileUpload = React.forwardRef<HTMLInputElement, FileUploadProps>((props, ref) => {
  return <FileUploadBase ref={ref} {...props} template="corporate" />;
});
