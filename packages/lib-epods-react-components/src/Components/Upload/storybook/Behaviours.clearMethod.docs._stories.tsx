import React from 'react';
import { FileUpload } from './UploadDoc';
import { Feedback } from '../../Feedback';
import { FileUpload as _FileUpload } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary, Story } from '@storybook/addon-docs/blocks';
import { Button } from '../../Button';

export default {
  title: 'Forms/FileUpload/Behaviors',
  component: FileUpload,
  parameters: {
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
        </div>
      ),
      source: {
        type: 'code',
        code: `export const ClearMethod = () => {
	const myRefCustomClear: any = React.createRef();
	return (
		<div style={{ display: 'flex', justifyContent: 'center', width: '700px' }}>
			<div>
				<FileUpload
					ref={myRefCustomClear}
					name="uploadErrorMessage"
					accept="image/*"
					maxFileSize={60000}
					url="./upload.php"
				/>
			</div>
			<br />
			<Button onClick={() => myRefCustomClear.current.clear()}>clear</Button>
		</div>
	);
};`,
      },
    },
  },
};

export const ClearMethod = () => {
  const myRefCustomClear: any = React.createRef();
  return (
    <div style={{ display: 'flex', maxWidth: '700px' }}>
      <FileUpload
        ref={myRefCustomClear}
        name="uploadErrorMessage"
        accept="image/*"
        maxFileSize={60000}
        url="./upload.php"
      />
      <Button className="mt-s ml-l" onClick={() => myRefCustomClear.current.clear()}>
        clear
      </Button>
    </div>
  );
};
