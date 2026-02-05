import { FileUpload, FileUploadErrorEvent, FileUploadUploadEvent } from 'primereact/fileupload';
import React, { useState } from 'react';
import meta from '../../meta-data.json';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { cancelOptions, chooseOptions, uploadOptions } from './styles';
import { emptyTemplate, getHeaderTemplate, getItemTemplate } from './templates';
import { IDummyProps } from './types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
  const {
    testId = 'epo-upload',
    onError,
    onUpload,
    onSelect,
    onProgress,
    onRemove,
    mode = 'base',
    template = 'neutral',
    ...rest
  } = props;
  const cssVersion = `epo-upload-${meta.version}`;
  const [update, setUpdate] = useState(false);

  const myRef: any = React.createRef();
  const getRef = () => {
    if (!ref) {
      return myRef;
    }
    return ref;
  };

  const handleOnUpload = (e: FileUploadUploadEvent) => {
    handleClear();

    if (onUpload) {
      onUpload(e);
    }
  };

  const handleOnError = (e: FileUploadErrorEvent) => {
    handleClear();

    if (onError) {
      onError(e);
    }
  };

  const handleClear = () => {
    getRef().current.clear();
    setUpdate((v) => !v);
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
        itemTemplate={template === 'corporate' ? null : getItemTemplate}
        emptyTemplate={emptyTemplate}
        headerTemplate={getHeaderTemplate}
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
