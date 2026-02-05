import { ArgsTable, Primary, PRIMARY_STORY } from '@storybook/addon-docs';
import React from 'react';
import { FileUpload, FileUploadProps } from '..';
import { Decorator } from '../../../Utilities/Storybook/DocsDecorator';
import { Feedback } from '../../Feedback';
import { argTypes } from './config/argTypes';
import { examplesJson, infoDescription } from './config/DocsConfig';

export default {
  title: 'Forms/FileUpload',
  component: FileUpload,
  argTypes: argTypes,
  args: {
    mode: 'advanced',
    disabled: false,
    auto: false,
    multiple: true,
    chooseLabel: 'Select file',
    uploadLabel: 'Upload',
    cancelLabel: 'Delete all',
  },
  parameters: {
    ...Decorator(Primary, ArgsTable, PRIMARY_STORY, examplesJson, infoDescription, argTypes),
  },
};

export const PlaygroundLite = (args: FileUploadProps) => {
  const [isUploadSuccessFull, setIsUploadSuccessFull] = React.useState(false);

  const onUpload = () => {
    setIsUploadSuccessFull(true);
  };

  return (
    <div style={{ width: '700px' }}>
      <div className="flex-grow-1">
        <FileUpload {...args} name="defaultUpload" onUpload={onUpload} accept="image/*" url="./upload.php" />
        <div style={{ paddingTop: '18px' }}>
          {isUploadSuccessFull && (
            <Feedback text="" title="Success:" kind="positive">
              <div style={{ minWidth: 585 }}>Files uploaded</div>
            </Feedback>
          )}
        </div>
      </div>
    </div>
  );
};
