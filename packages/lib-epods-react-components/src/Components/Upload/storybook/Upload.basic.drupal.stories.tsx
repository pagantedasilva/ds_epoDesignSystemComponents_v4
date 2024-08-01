import React from 'react';
import { FileUpload } from './UploadDoc';
import { Button } from '../../Button';
import { FileUpload as _FileUpload } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Primary } from '@storybook/addon-docs/blocks';

export default {
  title: 'Drupal/Forms/File-upload/CustomClear',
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
        code: `export const BasicUpload = () => {
	const myRefBasic: any = React.createRef();

	return (
		<div className="d-flex mb-l align-items-baseline" style={{ width: '700px' }}>
			<_FileUpload 
				name="defaultUpload" 
				accept="image/*" 
				url="./upload.php" 
				multiple={false}
				mode="basic"
				ref={myRefBasic} />
			<Button size='mini' className="ml-s" theme="tertiary-phantom" 
				onClick={() => myRefBasic.current.clear()}>
				clear
			</Button>
		</div>
	);
};`,
      },
    },
  },
};

export const Example = () => {
  const myRefBasic: any = React.createRef();

  return (
    <div className="d-flex mb-l align-items-baseline" style={{ width: '700px' }}>
      <_FileUpload
        name="defaultUpload"
        accept="image/*"
        url="./upload.php"
        multiple={false}
        mode="basic"
        ref={myRefBasic}
      />
      <Button size="mini" className="ml-s" theme="tertiary-phantom" onClick={() => myRefBasic.current.clear()}>
        clear
      </Button>
    </div>
  );
};
