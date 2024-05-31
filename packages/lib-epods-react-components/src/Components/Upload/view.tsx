import { FileUpload, FileUploadHeaderTemplateOptions, ItemTemplateOptions } from 'primereact/fileupload';
import React from 'react';
import { FileUploadProps } from '.';
import meta from '../../meta-data.json';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { cancelOptions, chooseOptions, uploadOptions } from './styles';
import { emptyTemplate, getHeaderTemplate, getItemTemplate } from './templates';
import { IDummyProps } from './types';

export const View = (props: IDummyProps) => {
	const { rootref, ...rest } = props;
	const cssVersion = `epo-upload-${meta.version}`;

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
				itemTemplate={(file: object, options: ItemTemplateOptions) => getItemTemplate(file, options)}
				emptyTemplate={(props: FileUploadProps) => emptyTemplate(props)}
				headerTemplate={(options: FileUploadHeaderTemplateOptions) => getHeaderTemplate(options)}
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
