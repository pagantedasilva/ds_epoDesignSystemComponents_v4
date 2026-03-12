import React from 'react';
import { FileUpload } from '..';
import { argTypes } from './config/argTypes';
import { Snackbar } from '../../Snackbar';
import { FormControl } from '../../FormControl';

export default {
  title: 'Forms/FileUpload',
  component: FileUpload,
  argTypes: argTypes,
  args: {
    label: '',
    caption: '',
    error: false,
    required: false,
    disabled: false,
    auto: false,
    multiple: true,
    chooseLabel: 'Select file',
    uploadLabel: 'Upload',
    cancelLabel: 'Delete all',
  },
};

export const PlaygroundLite = (args: any) => {
  const [isUploadSuccessFull, setIsUploadSuccessFull] = React.useState(false);
  const { label, caption, error, required, disabled, ...fileUploadArgs } = args;

  const onUpload = () => {
    setIsUploadSuccessFull(true);
  };

  const onError = () => {
    setIsUploadSuccessFull(true); // demo purpose
  };

  return (
    <div style={{ width: '700px' }}>
      <div className="flex-grow-1">
        <FormControl label={label} caption={caption} error={error} required={required} disabled={disabled}>
          <FileUpload
            {...fileUploadArgs}
            name="defaultUpload"
            onUpload={onUpload}
            onError={onError}
            accept="image/*"
            url="./upload.php"
            disabled={disabled}
          />
        </FormControl>
        <div style={{ paddingTop: '18px', width: '100%' }}>
          {isUploadSuccessFull && (
            <Snackbar
              text="Files uploaded"
   
              theme="positive"
              displayTitleOnTooltip={false}
              displayBlock
              onClose={() => setIsUploadSuccessFull(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
};
