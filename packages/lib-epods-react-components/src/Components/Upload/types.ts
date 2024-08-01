import { BaseCustomProps } from '../../Utilities/types/SharedProps';

type ModeType = 'basic' | 'advanced';

interface OptionsType {
  label?: string;
  icon?: string;
  iconOnly?: boolean;
  className?: string;
  style?: object;
}

interface HeaderTemplateOptions {
  className: string;
  chooseButton: JSX.Element;
  uploadButton: JSX.Element;
  cancelButton: JSX.Element;
  element: JSX.Element;
  props: ISharedOwnProps;
}

type HeaderTemplateType = React.ReactNode | ((options: HeaderTemplateOptions) => React.ReactNode);

interface ItemTemplateOptions {
  onRemove(event: React.SyntheticEvent): void;
  previewElement: JSX.Element;
  fileNameElement: JSX.Element;
  sizeElement: JSX.Element;
  removeElement: JSX.Element;
  formatSize: string;
  element: JSX.Element;
  props: ISharedOwnProps;
}

type ItemTemplateType = React.ReactNode | ((file: object, options: ItemTemplateOptions) => React.ReactNode);

type EmptyTemplateType = React.ReactNode | ((props: ISharedOwnProps) => React.ReactNode);

interface BeforeUploadParams {
  xhr: XMLHttpRequest;
  formData: FormData;
}

interface BeforeSendParams extends BeforeUploadParams {}

interface FilesParam {
  files: File[];
}

interface UploadParams extends FilesParam {
  xhr: XMLHttpRequest;
}

interface ErrorParams extends UploadParams {}

interface SelectParams extends FilesParam {
  originalEvent: React.SyntheticEvent;
}

interface ProgressParams {
  originalEvent: React.SyntheticEvent;
  progress: number;
}

interface RemoveParams extends SelectParams {}

export interface ISharedOwnProps {
  /**
   * Unique identifier of the element.
   */
  id?: string;
  /**
   * Name of the request parameter to identify the files at backend.
   */
  name?: string; //	null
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
  invalidFileSizeMessageDe?: string;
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
  onBeforeUpload?: (e: BeforeUploadParams) => void;
  /**
   * Callback to invoke before file send begins to customize the request such as adding headers.
   */
  onBeforeSend?: (e: BeforeSendParams) => void;
  /**
   * Callback to invoke when file upload is complete.
   */
  onUpload?: (e: UploadParams) => void;
  /**
   * Callback to invoke if file upload fails.
   */
  onError?: (e: ErrorParams) => void;
  /**
   * Callback to invoke when files in queue are removed without uploading.
   */
  onClear?: () => void;
  /**
   * Callback to invoke when file upload is complete.
   */
  onSelect?: (e: SelectParams) => void;
  /**
   * Callback to invoke when files are selected.
   */
  onProgress?: (e: ProgressParams) => void;
  /**
   * Callback to invoke when a validation file fails.
   */
  onValidationFail?: (file: File) => void;
  /**
   * Callback to invoke in custom upload mode to upload the files manually.
   */
  uploadHandler?: (e: FilesParam) => void;
  /**
   * Callback to invoke when a file is removed without uploading using clear button of a file.
   */
  onRemove?: (e: RemoveParams) => void;
  /**
   * Uploads the selected files.
   */
  upload?: () => void;
  /**
   * Clears the files list.
   */
  clear?: () => void;

  /**
   * NEW PROPS: TODO
   */
  invalidFileSizeMessageDetail?: string;
  /**
   * NEW PROPS: TODO
   */
  chooseOptions?: OptionsType;
  /**
   * NEW PROPS: TODO
   */
  uploadOptions?: OptionsType;
  /**
   * NEW PROPS: TODO
   */
  cancelOptions?: OptionsType;
  /**
   * NEW PROPS: TODO
   */
  headerClassName?: string;
  /**
   * NEW PROPS: TODO
   */
  headerStyle?: object;
  /**
   * NEW PROPS: TODO
   */
  contentClassName?: string;
  /**
   * NEW PROPS: TODO
   */
  contentStyle?: object;
  /**
   * NEW PROPS: TODO
   */
  headerTemplate?: HeaderTemplateType;
  /**
   * NEW PROPS: TODO
   */
  itemTemplate?: ItemTemplateType;
  /**
   * Unique identifier for test purposes.
   */
  testId?: string;
}

export type ISharedProps = ISharedOwnProps;

// // Smart Component types
export type ISmartProps = ISmartOwnProps & ISharedProps;
export type ISmartState = ISmartOwnState & ISmartOwnStateToDummyProps & BaseCustomProps;

export interface ISmartOwnProps {
  // Props to pass and be only used by smart component
}

export interface ISmartOwnState {} // State to be defined and used only inside smart component (i.e., to calculate other internal states and/or dummy props)

export interface ISmartOwnStateToDummyProps {
  // Smart state to be passed to dummy through its props
}

// // Dummy Component types
export type IDummyProps = IDummyOwnProps & ISmartOwnStateToDummyProps & ISharedProps & IHandlers;

export interface IDummyOwnProps {
  // Props needed only by the dummy component
  rootref?: any;
}

// // Types for event handlings
export interface IHandlers {
  // onChangeHandler: SelectProps['onChange'];
}
