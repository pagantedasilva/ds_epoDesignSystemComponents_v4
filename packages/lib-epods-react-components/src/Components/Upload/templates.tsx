import { FileUploadHeaderTemplateOptions, ItemTemplateOptions } from 'primereact/fileupload';
import React from 'react';
import { FileUploadProps } from '.';
import { Button } from '../Button';
import { MIcon } from '../Icon';
import { languageProvider } from './i18n';

const EmptyTemplate = ({ dragDropLabel }: any) => {
  return (
    <div className="p-m-0 p-fileupload-containerTemplate">
      <MIcon
        className="p-fileupload-icon"
        icon="file_upload"
        color="var(--epods--color-text-secondary)"
        size="var(--epods--icon-small)"
      />
      <span className="p-fileupload-dragDropLabel">{dragDropLabel}</span>
    </div>
  );
};

export const emptyTemplate = (props: FileUploadProps) => {
  const defaultDragDropLabel = props.auto ? languageProvider.en.dragDropAreaAuto : languageProvider.en.dragDropArea;

  const dragDropLabel = props.dragDropLabel ? props.dragDropLabel : defaultDragDropLabel;

  return <EmptyTemplate dragDropLabel={dragDropLabel} auto={props.auto} />;
};

export const getHeaderTemplate = (options: FileUploadHeaderTemplateOptions) => {
  const { className, chooseButton, uploadButton, cancelButton } = options;

  return (
    <div
      className={`${className} p-fileupload-headerTemplate`}
      style={{ backgroundColor: 'transparent', display: 'flex', alignItems: 'center' }}
    >
      {chooseButton}
      <div className="flex align-items-center ml-auto">
        {cancelButton}
        {uploadButton}
      </div>
    </div>
  );
};

export const getItemTemplate = (file: any, options: ItemTemplateOptions) => {
  const removeButton = (
    <Button
      aria-label={`Delete file ${file.name}`}
      theme="minimal"
      size="mini"
      iconBefore="close"
      className="p-fileupload-removeButton"
      onClick={() => options.removeElement.props.children.props.onClick()}
    />
  );

  return (
    <div className="p-m-0 p-fileupload-containerTemplate">
      <div className="p-fileupload-nameStyle">{file.name}</div>
      <div className="p-fileupload-sizeStyle">
        {file.size >= 1000000 ? (file.size / 1000000).toFixed(3) + ' MB' : (file.size / 1000).toFixed(3) + ' KB'}
      </div>
      <div className="p-fileupload-removeElementStyle">{removeButton}</div>
    </div>
  );
};
