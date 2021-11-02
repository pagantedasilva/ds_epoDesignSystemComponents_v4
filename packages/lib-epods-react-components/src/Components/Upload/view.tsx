import React, { forwardRef } from 'react';
import { Icon } from '../Icon';
import { useStyletron } from 'baseui';
import { languageProvider } from './i18n';
import { FileUpload } from 'primereact/fileupload';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { IDummyProps } from './types';
import * as meta from '../../meta-data.json';

const EmptyTemplate = ({ dragDropLabel }: any) => {
	const [useCss] = useStyletron();
	return (
		<div className={'p-m-0 ' + useCss({ display: 'flex', alignItems: 'center' })}>
			<Icon icon="file_upload" color="rgb(159, 164, 170)"></Icon>
			<span>{dragDropLabel}</span>
		</div>
	);
};

export const View = (props: IDummyProps) => {
	const { rootref, testId = 'epo-upload', ...rest } = props;
	const uploadOptions = { label: 'Upload', icon: <Icon icon="file_upload" />, className: 'pi-upload-button' };
	const cancelOptions = {
		label: props.cancelLabel || languageProvider.en.cancelLabel,
		icon: <Icon icon="delete_sweep" />,
		className: 'pi-delete-button',
	};
	const cssVersion = `epo-upload-${meta.version}`;
	
	return (
		<div
			data-testid={testId}
			data-epo={cssVersion}
			{...{ part: cssVersion }}
			className={cssVersion}
		>
			<FileUpload
				ref={rootref}
				{...rest}
				chooseLabel={props.chooseLabel || languageProvider.en.chooseLabel}
				uploadOptions={uploadOptions}
				cancelOptions={cancelOptions}
				emptyTemplate={() => (
					<EmptyTemplate dragDropLabel={props.dragDropLabel || languageProvider.en.dragdropArea} />
				)}
				// cancelLabel={props.cancelLabel || languageProvider.en.cancelLabel} // TODO: review v3.0
				multiple={props.multiple || true}
				mode={props.mode || 'advanced'}
				auto={props.auto || false}
				// onSelect={(e: any) => console.log('files selected')} // NOT WORKING :: PRIME BUG
				{...getBaseCustomProps(props)}
			/>
		</div>
	);
};
