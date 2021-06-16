import React, { forwardRef } from 'react';

import { Icon } from '../Icon';
import { useStyletron } from 'baseui';
import { languageProvider } from './i18n';

import { FileUpload } from 'primereact/fileupload';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { IDummyProps } from './types';
import './styles.scss'; // this import is needed to overrite the primereact styles

const EmptyTmpt = () => {
	const [useCss] = useStyletron();
	return (
		<div className={'p-m-0 ' + useCss({ display: 'flex', alignItems: 'center' })}>
			<Icon icon="publish" color="rgb(159, 164, 170)"></Icon>
			<span>{languageProvider.en.dragdropArea}</span>
		</div>
	);
};

export const View = (props: IDummyProps) => {
	const { rootref, ...rest } = props;
	return (
		<div data-epo="epo-upload" className="epo-upload">
			<FileUpload
				ref={rootref}
				{...rest}
				chooseLabel={props.chooseLabel || languageProvider.en.chooseLabel}
				cancelLabel={props.cancelLabel || languageProvider.en.cancelLabel}
				// emptyTemplate={props.emptyTemplate || (() => <EmptyTmpt />)}
				emptyTemplate={() => <EmptyTmpt />}
				multiple={props.multiple || true}
				mode={props.mode || 'advanced'}
				auto={props.auto || false}
				// onSelect={(e: any) => console.log('files selected')} // NOT WORKING :: PRIME BUG
				{...getBaseCustomProps(props)}
			/>
		</div>
	);
};
