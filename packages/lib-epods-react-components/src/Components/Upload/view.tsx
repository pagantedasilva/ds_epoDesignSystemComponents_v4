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

	const getChooseLabel = () => {
		return chooseOptions(props.mode, props.auto, props.chooseLabel);
	}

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
				chooseOptions={chooseOptions(props.mode, props.auto, props.chooseLabel, props.chooseOptions)}
				uploadOptions={uploadOptions(props.uploadOptions)}
				cancelOptions={cancelOptions(props.cancelOptions)}
				mode={props.mode || 'advanced'}
				auto={props.auto || false}
				multiple={props.multiple || true}
				contentClassName="p-fileupload-container"
				{...getBaseCustomProps(props)} />
		</div>
	);
}
