import { FileUpload, FileUploadHeaderTemplateOptions, FileUploadSelectEvent, FileUploadUploadEvent, ItemTemplateOptions } from 'primereact/fileupload';
import React, { useState } from 'react';
import meta from '../../meta-data.json';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { cancelOptions, chooseOptions, uploadOptions } from './styles';
import { emptyTemplate, getHeaderTemplate, getItemTemplate, onTemplateSelect, onTemplateUpload } from './templates';
import { IDummyProps } from './types';
import { FileUploadProps } from '.';

export const View = (props: IDummyProps) => {
	const { rootref, ...rest } = props;
	const cssVersion = `epo-upload-${meta.version}`;

	const [totalSize, setTotalSize] = useState(0);

	return (
		<div
			data-testid={'epo-ds-fileupload-testid'}
			data-epo={cssVersion}
			{...{ part: cssVersion, mode: props.mode }}
			className={cssVersion + ' ' + props.mode + ' p-fileUpload '}
		>
			<FileUpload
				ref={rootref}
				{...rest}
				itemTemplate={(file: object, options: ItemTemplateOptions) => getItemTemplate(setTotalSize, file, options)}
				emptyTemplate={(props: FileUploadProps) => emptyTemplate(props)}
				onUpload={(event: FileUploadUploadEvent) => onTemplateUpload(setTotalSize, event)}
				onSelect={(event: FileUploadSelectEvent) => onTemplateSelect(totalSize, setTotalSize, event)}
				onClear={() => setTotalSize(0)}
				headerTemplate={(options: FileUploadHeaderTemplateOptions) => getHeaderTemplate(totalSize, options)}
				chooseOptions={chooseOptions}
				uploadOptions={uploadOptions}
				cancelOptions={cancelOptions}
				mode={props.mode || 'advanced'}
				auto={props.auto || false}
				contentClassName="p-fileupload-container"
				{...getBaseCustomProps(props)} />
		</div>
	);
}
