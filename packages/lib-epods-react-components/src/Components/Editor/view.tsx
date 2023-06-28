import React from 'react';
import { IDummyProps } from './types';
import * as meta from '../../meta-data.json';
import { Editor } from './_lib';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { editorConfiguration, data, ...rest } = props;
	console.log(<Editor />);
	return (
		<div ref={ref} data-epo={`epo-editor-${meta.version}`}>
			<Editor data={data} config={editorConfiguration} {...rest}></Editor>
		</div>
	);
});
