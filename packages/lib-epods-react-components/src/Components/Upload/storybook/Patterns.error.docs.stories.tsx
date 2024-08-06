import { Primary } from '@storybook/addon-docs/blocks';
import React from 'react';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Feedback } from '../../Feedback';
import { FileUpload } from './UploadDoc';

export default {
  title: 'Forms/FileUpload/Patterns',
  component: FileUpload,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
    },
  },
};

export const UploadWithError = () => {
  const [isUploadError, setIsUploadError] = React.useState<any>(false);

  const onError = () => {
    setIsUploadError(true);
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', maxWidth: '700px' }}>
      <FileUpload name="uploadErrorMessage" accept="image/*" onError={onError} url="//www.example.com" />
      <div style={{ paddingTop: '18px' }}>
        {isUploadError && (
          <Feedback text="An error has occurred while uploading the files" title="Error:" kind="negative" />
        )}
      </div>
    </div>
  );
};
