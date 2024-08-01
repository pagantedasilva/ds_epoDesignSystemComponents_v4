import React from 'react';
import { getStorybookBaseTableConfig } from '../../../Utilities/types/SharedProps';
import { Feedback } from '../../Feedback';
import { FileUpload, FileUploadProps } from '..';
import { playgroundStyles } from '../../../Utilities/utils/Storybook/Customs';
import { Title, Subtitle, Description, Primary, ArgsTable, Stories, PRIMARY_STORY } from '@storybook/addon-docs/blocks';
export default {
  title: 'Drupal/Forms/File-upload/Playgrounds',
  component: FileUpload,
  argTypes: {
    /* 		data: { table: { disable: true } },
				onBlur: { table: { disable: true } },
				onSelect: { table: { disable: true } },
				nodeRenderer: { table: { disable: true } },
				onExpand: { table: { disable: true } },
				multiSelect: { table: { disable: true } },
				propagateSelect: { table: { disable: true } },
				propagateSelectUpwards: { table: { disable: true } },
				propagateCollapse: { table: { disable: true } },
				expandOnKeyboardSelect: { table: { disable: true } },
				togglableSelect: { table: { disable: true } },
				defaultExpandedIds: { table: { disable: true } },
				defaultSelectedIds: { table: { disable: true } },
				defaultDisabledIds: { table: { disable: true } },
				clickAction: { table: { disable: true } }, */

    onSelect: { table: { disable: true } },
    url: { table: { disable: true } },
    multiple: { table: { disable: true } },
    accept: { table: { disable: true } },
    style: { table: { disable: true } },
    withCredentials: { table: { disable: true } },
    previewWidth: { table: { disable: true } },
    customUpload: { table: { disable: true } },
    emptyTemplate: { table: { disable: true } },
    onBeforeUpload: { table: { disable: true } },
    onBeforeSend: { table: { disable: true } },
    onUpload: { table: { disable: true } },
    onError: { table: { disable: true } },
    onClear: { table: { disable: true } },
    onProgress: { table: { disable: true } },
    onValidationFail: { table: { disable: true } },
    uploadHandler: { table: { disable: true } },
    onRemove: { table: { disable: true } },
    upload: { table: { disable: true } },
    clear: { table: { disable: true } },
    invalidFileSizeMessageDetail: { table: { disable: true } },
    chooseOptions: { table: { disable: true } },
    uploadOptions: { table: { disable: true } },
    cancelOptions: { table: { disable: true } },
    headerClassName: { table: { disable: true } },
    headerStyle: { table: { disable: true } },
    contentClassName: { table: { disable: true } },
    contentStyle: { table: { disable: true } },
    headerTemplate: { table: { disable: true } },
    itemTemplate: { table: { disable: true } },
    testId: { table: { disable: true } },

    mode: {
      table: { category: 'Control' },
      control: { type: 'select', options: ['advanced', 'basic'] },
      options: ['advanced', 'basic'],
    },
    disabled: { table: { category: 'Control' }, control: { type: 'boolean' } },
    auto: { table: { category: 'Control' }, control: { type: 'boolean' } },
    chooseLabel: { table: { category: 'Layout' }, control: { type: 'text' } },
    uploadLabel: { table: { category: 'Layout' }, control: { type: 'text' } },
    cancelLabel: { table: { category: 'Layout' }, control: { type: 'text' } },
    dragDropLabel: { table: { category: 'Layout' }, control: { type: 'text' } },
    maxFileSize: { table: { category: 'Control' }, control: { type: 'number' } },
    invalidFileSizeMessageSummary: { table: { category: 'Layout' }, control: { type: 'text' } },
    invalidFileSizeMessageDe: { table: { category: 'Layout' }, control: { type: 'text' } },
    // -----------------------------------
    id: { table: { disable: true } },
    inputRef: { table: { disable: true } },
    key: { table: { disable: true } },
    ref: { table: { disable: true } },
    className: { table: { disable: true } },
    'root-ref': { table: { disable: true } },
    'root-role': { table: { disable: true } },
    'root-tabindex': { table: { disable: true } },
    'root-props': { table: { disable: true } },
    name: { table: { disable: true } },
    tabIndex: { table: { disable: true } },
    'input-props': { table: { disable: true } },
  },
  parameters: {
    epo: 'drupal-playground',
    docs: {
      page: () => (
        <div className="docstable">
          <style>{playgroundStyles}</style>
          <Primary />
          <ArgsTable story={PRIMARY_STORY} />
        </div>
      ),
    },
  },
};

export const PlaygroundLite = (args: FileUploadProps) => {
  const [isUploadSuccessFull, setIsUploadSuccessFull] = React.useState<any>(false);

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
