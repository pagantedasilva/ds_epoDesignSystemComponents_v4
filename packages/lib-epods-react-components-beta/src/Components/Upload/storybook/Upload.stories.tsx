import React, {useRef} from 'react';
import { UploadDoc as Upload, IPropTypes } from './UploadDoc';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { DocFeedback as Feedback } from "../../Feedback/storybook/FeedbackDoc";

export default {
  title: 'Form/Upload',
  component: Upload,
  argTypes: {
    ...getStorybookBaseTableConfig,
  },
  parameters: {
    docs: {
      source: {
        // type: 'code' // It shows all code of story not only the button definition
      },
      description: {
        component: '',
      },
    },
  },
};

export const Default = () => {
  const [isUploadSuccessFull, setIsUploadSuccessFull] = React.useState<any>(false);

  const onUpload = () => {
    setIsUploadSuccessFull(true);
    console.log('Upload successful');
  }

  return <div style={{display: 'flex', justifyContent: 'center', width: 700}}>
    <Upload
      name="defaultUpload"
      onUpload={onUpload}
      accept="image/*"
      url="./upload.php"
    />
    <div style={{paddingTop: '18px'}}>
      {isUploadSuccessFull && <Feedback text="" title="Success:" kind="positive">
        <div style={{minWidth: 585}}>Files uploaded</div>
      </Feedback>}
    </div>
  </div>
}

export const UploadMaxSizeExceeded = () => {
  return <div style={{display: 'flex', justifyContent: 'center', width: 700}}>
    <Upload
      name="uploadErrorMessage"
      accept="image/*"
      maxFileSize={60000}
      url="./upload.php" />
  </div>
}

export const UploadWithError = () => {
  const [isUploadError, setIsUploadError] = React.useState<any>(false);

  const onError = () => {
    setIsUploadError(true);
    console.log('Upload error triggered');
  }

  return <div style={{display: 'flex', justifyContent: 'center', flexDirection: 'column', width: 700}}>
    <Upload
      name="uploadErrorMessage"
      accept="image/*"
      onError={onError}
      url="//www.example.com" />
      <div style={{paddingTop: '18px'}}>
        {isUploadError && <Feedback text="" title="Error:" kind="negative">
          <div style={{minWidth: 585}}>An error has occurred while uploading the files</div>
        </Feedback>}
      </div>
  </div>
}