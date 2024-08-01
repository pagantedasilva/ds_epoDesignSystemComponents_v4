import {
  FileUpload,
  FileUploadErrorEvent,
  FileUploadHeaderTemplateOptions,
  FileUploadUploadEvent,
  ItemTemplateOptions,
} from 'primereact/fileupload';
import React, { useState } from 'react';
import { FileUploadProps } from '.';
import meta from '../../meta-data.json';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { cancelOptions, chooseOptions, uploadOptions } from './styles';
import { emptyTemplate, getHeaderTemplate, getItemTemplate } from './templates';
import { IDummyProps } from './types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const { testId = 'epo-upload', onError, onUpload, ...rest } = props;
  const cssVersion = `epo-upload-${meta.version}`;
  const [update, setUpdate] = useState(false);

  const myRef: any = React.createRef();

  const getRef = () => {
    if (!ref) {
      return myRef;
    }
    return ref;
  };

  const handleClear = () => {
    getRef().current.clear();
    setUpdate((prev) => !prev); // Force re-render
  };

  const handleOnUpload = (e: FileUploadUploadEvent) => {
    handleClear();
    if (onUpload) {
      onUpload(e); // Call the provided onUpload method via props.
    }
  };

  const handleOnError = (e: FileUploadErrorEvent) => {
    handleClear();
    if (onError) {
      onError(e); // Call the provided onError method via props.
    }
  };

  return (
    <div
      data-testid={testId}
      data-epo={cssVersion}
      {...{ part: cssVersion, mode: props.mode }}
      className={cssVersion + ' ' + props.mode + ' p-fileUpload '}
    >
      <FileUpload
        key={update} // Use key to force a new mount of the component
        ref={getRef()}
        {...rest}
        itemTemplate={(file: object, options: ItemTemplateOptions) => getItemTemplate(file, options)}
        emptyTemplate={(props: FileUploadProps) => emptyTemplate(props)}
        headerTemplate={(options: FileUploadHeaderTemplateOptions) => getHeaderTemplate(options)}
        chooseOptions={chooseOptions(props.mode, props.auto, props.chooseLabel, props.chooseOptions)}
        uploadOptions={uploadOptions(props.uploadOptions)}
        cancelOptions={cancelOptions(props.cancelOptions)}
        onUpload={handleOnUpload}
        onError={handleOnError}
        mode={props.mode || 'advanced'}
        auto={props.auto || false}
        multiple={props.multiple || true}
        contentClassName="p-fileupload-container"
        {...getBaseCustomProps(props)}
      />
    </div>
  );
});
