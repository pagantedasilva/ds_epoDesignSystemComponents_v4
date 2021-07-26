import React, { forwardRef } from 'react';
import { Icon } from '../Icon';
import { useStyletron } from 'baseui';
import { languageProvider } from './i18n';
import { FileUpload } from 'primereact/fileupload';
import { getBaseCustomProps } from '../../Utilities/types/SharedProps';
import { IDummyProps } from './types';
import * as meta from '../../meta-data.json';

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
	const { rootref, testId = 'epo-upload', ...rest } = props;
	return (
		<div
			data-testid={testId}
			data-epo={`epo-upload-${meta.version}`}
			{...{ part: `epo-upload-${meta.version}` }}
			className={`epo-upload-${meta.version}`}
		>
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
