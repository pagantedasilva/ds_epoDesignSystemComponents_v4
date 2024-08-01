import React from 'react';
import { FileUpload } from './UploadDoc';
import { Feedback } from '../../Feedback';
import { FileUpload as _FileUpload } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Story } from '@storybook/addon-docs/blocks';

export default {
  title: 'Drupal/Forms/File-upload/LimitToOneFile',
  component: FileUpload,
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `
				export const LimitFiles = () => {
	const [isUploadSuccessFull, setIsUploadSuccessFull] = React.useState<any>(false);
	const [hasFiles, setHasFiles] = React.useState<any>(0);
	const [chooseButton, setChooseButton] = React.useState<any>({});
	const [sizeErrorMessage, setSizeErrorMessage] = React.useState<any>(undefined);
	const [summaryErrorMessage, setSummaryErrorMessage] = React.useState<any>(undefined);
	const myRefLimit: any = React.createRef();

	const onUpload = () => {
		setIsUploadSuccessFull(true);
	};

	const onClearHandler = () => {
		setHasFiles(0);
		setSizeErrorMessage(undefined)
		setSummaryErrorMessage(undefined)
		setChooseButton({})
	};

	const onSelectHandler = (args) => {
		console.log(myRefLimit.current)
		setHasFiles(0.001);
		setSizeErrorMessage("")
		setSummaryErrorMessage("You can only upload one file")
		setChooseButton({
			className: 'd-none',
		})
		return false
	};

	return (
		<div className="d-flex mb-l justify-content-center" style={{ width: '700px' }} >
			<_FileUpload 
				name="defaultUpload" 
				onUpload={onUpload} 
				accept="image/*" 
				url="./upload.php" 
				multiple={false}
				onSelect={onSelectHandler}
				onClear={onClearHandler}
				maxFileSize={hasFiles}
				chooseLabel="Select file"
				chooseOptions={chooseButton}
				cancelOptions={{label: "Delete"}}
				invalidFileSizeMessageDetail={sizeErrorMessage}
				invalidFileSizeMessageSummary={summaryErrorMessage}
				ref={myRefLimit} 
			/>
			<div className='pt-l'>
				{isUploadSuccessFull && (
					<Feedback text="" title="Success:" kind="positive">
						<div>Files uploaded</div>
					</Feedback>
				)}
			</div>
		</div>
	);
};`,
      },
    },
  },
};

export const Example = () => {
  const [isUploadSuccessFull, setIsUploadSuccessFull] = React.useState<any>(false);
  const [hasFiles, setHasFiles] = React.useState<any>(0);
  const [chooseButton, setChooseButton] = React.useState<any>({});
  const [sizeErrorMessage, setSizeErrorMessage] = React.useState<any>(undefined);
  const [summaryErrorMessage, setSummaryErrorMessage] = React.useState<any>(undefined);
  const myRefLimit: any = React.createRef();

  const onUpload = () => {
    setIsUploadSuccessFull(true);
  };

  const onClearHandler = () => {
    setHasFiles(0);
    setSizeErrorMessage(undefined);
    setSummaryErrorMessage(undefined);
    setChooseButton({});
  };

  const onSelectHandler = (args) => {
    console.log(myRefLimit.current);
    setHasFiles(0.001);
    setSizeErrorMessage('');
    setSummaryErrorMessage('You can only upload one file');
    setChooseButton({
      className: 'd-none',
    });
    return false;
  };

  return (
    <div className="d-flex mb-l justify-content-center" style={{ width: '700px' }}>
      <_FileUpload
        name="defaultUpload"
        onUpload={onUpload}
        accept="image/*"
        url="./upload.php"
        multiple={false}
        onSelect={onSelectHandler}
        onClear={onClearHandler}
        maxFileSize={hasFiles}
        chooseLabel="Select file"
        chooseOptions={chooseButton}
        cancelOptions={{ label: 'Delete' }}
        invalidFileSizeMessageDetail={sizeErrorMessage}
        invalidFileSizeMessageSummary={summaryErrorMessage}
        ref={myRefLimit}
      />
      <div className="pt-l">
        {isUploadSuccessFull && (
          <Feedback text="" title="Success:" kind="positive">
            <div style={{ minWidth: '585px' }}>Files uploaded</div>
          </Feedback>
        )}
      </div>
    </div>
  );
};
