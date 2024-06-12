import {
	FileUpload,
	FileUploadErrorEvent,
	FileUploadHeaderTemplateOptions,
	FileUploadUploadEvent,
	ItemTemplateOptions,
} from 'primereact/fileupload';
import React, { useRef } from 'react';
import { FileUploadProps } from '.';
import meta from '../../meta-data.json';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { cancelOptions, chooseOptions, uploadOptions } from './styles';
import { emptyTemplate, getHeaderTemplate, getItemTemplate } from './templates';
import { IDummyProps } from './types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { testId = 'epo-upload', ...rest } = props;
	const cssVersion = `epo-upload-${meta.version}`;
	const myRef = useRef();

	const getRef = () => {
		if (!ref) {
			return myRef;
		}
		return ref;
	};

	return (
		<div
			data-testid={testId}
			data-epo={cssVersion}
			{...{ part: cssVersion, mode: props.mode }}
			className={cssVersion + ' ' + props.mode + ' p-fileUpload '}
		>
			<FileUpload
				ref={getRef()}
				{...rest}
				itemTemplate={(file: object, options: ItemTemplateOptions) => getItemTemplate(file, options)}
				emptyTemplate={(props: FileUploadProps) => emptyTemplate(props)}
				headerTemplate={(options: FileUploadHeaderTemplateOptions) => getHeaderTemplate(options)}
				chooseOptions={chooseOptions(props.mode, props.auto, props.chooseLabel, props.chooseOptions)}
				uploadOptions={uploadOptions(props.uploadOptions)}
				cancelOptions={cancelOptions(props.cancelOptions)}
				onUpload={(event: FileUploadUploadEvent) => {
					if (props.onUpload) props.onUpload(event);
					getRef().current.clear();
				}}
				onError={(event: FileUploadErrorEvent) => {
					if (props.onError) props.onError(event);
					getRef().current.clear();
				}}
				mode={props.mode || 'advanced'}
				auto={props.auto || false}
				multiple={props.multiple || true}
				contentClassName="p-fileupload-container"
				{...getBaseCustomProps(props)}
			/>
		</div>
	);
});
