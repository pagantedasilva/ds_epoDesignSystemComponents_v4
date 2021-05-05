import React from 'react';

//import './styles.scss';

//import 'primereact/resources/themes/saga-blue/theme.css';
//import 'primereact/resources/primereact.min.css';

import { Icon } from '../Icon';
import { useStyletron } from 'baseui';
import { languageProvider } from './i18n';

import { FileUpload, FileUploadProps } from 'primereact/fileupload';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';

const EmptyTmpt = () => {
	const [useCss] = useStyletron();
	return (
		<div className={'p-m-0 ' + useCss({ display: 'flex', alignItems: 'center' })}>
			<Icon icon="publish" color="rgb(159, 164, 170)"></Icon>
			<span>{languageProvider.en.dragdropArea}</span>
		</div>
	);
};

export const View = (props: FileUploadProps) => {
	return (
		<div data-epo="epo-upload" className="epo-upload">
			<FileUpload
				chooseLabel={languageProvider.en.chooseLabel}
				cancelLabel={languageProvider.en.cancelLabel}
				emptyTemplate={() => <EmptyTmpt />}
				multiple={props.multiple || true}
				mode={props.mode || 'advanced'}
				auto={props.auto || false}
				// onSelect={(e: any) => console.log('files selected')} // NOT WORKING :: PRIME BUG
				{...props}
				{...getBaseCustomProps(props)}
			/>
		</div>
	);
};
