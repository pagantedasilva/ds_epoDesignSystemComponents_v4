import React, { FC, ReactNode } from 'react';
import { FileUpload as BaseFileUpload } from '../index';

export interface IPropTypes {
  /**
   * Unique identifier of the element.
   */
  id?: string;
  /**
   * Name of the request parameter to identify the files at backend.
   */
  name?: string; //	null
  /**
   * Sets the reference property.
   */
  ref?: any; //	null
  /**
   * Remote url to upload the files.
   */
  url?: string; //	null
  /**
   * Defines the UI of the component, possible values are "advanced" and "basic".
   */
  mode?: string; //	advanced
  /**
   * Used to select multiple files at once from file dialog.
   */
  multiple?: boolean; //	false
  /**
   * Pattern to restrict the allowed file types such as "image/*".
   */
  accept?: string; //	false
  /**
   * Disables the upload functionality.
   */
  disabled?: boolean; //	false
  /**
   * When enabled, upload begins automatically after selection is completed.
   */

  auto?: boolean; //	false
  /**
   * Maximum file size allowed in bytes.
   */
  maxFileSize?: number; //	null
  /**
   * Summary message of the invalid fize size.
   * {0}: Invalid file size
   */
  invalidFileSizeMessageSummary?: string;
  /**
   * Detail message of the invalid fize size.
   * Maximun upload size is {0}.
   */
  invalidFileSizeMessageDetail?: string;
  /**
   * Inline style of the component.
   */
  style?: string; //	null
  /**
   * Style class of the component.
   */
  className?: string; //	null
  /**
   * Cross-site Access-Control requests should be made using credentials such as cookies, authorization headers or TLS client certificates.
   */
  withCredentials?: boolean; //	false
  /**
   * Width of the image thumbnail in pixels.
   */
  previewWidth?: number; //	50
  /**
   * Label of the choose button.
   */
  chooseLabel?: string; //	Choose
  /**
   * Label of the upload button.
   */
  uploadLabel?: string; //	Upload
  /**
   * Label of the cancel button.
   */
  cancelLabel?: string; //	Cancel
  /**
   * Label of the drag and drop area.
   */
  dragDropLabel?: string;
  /**
   * Whether to use the default upload or a manual implementation defined in uploadHandler callback.
   */
  customUpload?: boolean; //	false
  /**
   * The template of empty content in container.
   */
  emptyTemplate?: any; //	null

  /**
   * Callback to invoke before file upload begins to customize the request such as post parameters before the files.
   */
  onBeforeUpload?: ({ xhr: Request, formData: FormData }: any) => any;
  /**
   * Callback to invoke before file send begins to customize the request such as adding headers.
   */
  onBeforeSend?: ({ xhr: Request, formData: FormData }: any) => any;
  /**
   * Callback to invoke when file upload is complete.
   */
  onUpload?: ({ xhr: Request, files: [] }: any) => any;
  /**
   * Callback to invoke if file upload fails.
   */
  onError?: ({ xhr: Request, files: [] }: any) => any;
  /**
   * Callback to invoke when files in queue are removed without uploading.
   */
  onClear?: () => any;
  /**
   * Callback to invoke when file upload is complete.
   */
  onSelect?: ({ originalEvent: Request, files: [] }: any) => any;
  /**
   * Callback to invoke when files are selected.
   */
  onProgress?: ({ originalEvent, event }: any) => any;
  /**
   * Callback to invoke when a validation file fails.
   */
  onValidationFail?: ({ originalEvent, event }: any) => any;
  /**
   * Callback to invoke in custom upload mode to upload the files manually.
   */
  uploadHandler?: ({ files: [] }: any) => any;
  /**
   * Callback to invoke when a file is removed without uploading using clear button of a file.
   */
  onRemove?: ({ originalEvent: Request, file: any }: any) => any;
  /**
   * Uploads the selected files (used via reference)
   */
  upload?: () => void;
  /**
   * Clears the files list (used via reference)
   */
  clear?: () => void;
}

export const FileUpload: FC<IPropTypes> = (props) => {
  return <BaseFileUpload {...props} />;
};

export default React.memo(FileUpload);
