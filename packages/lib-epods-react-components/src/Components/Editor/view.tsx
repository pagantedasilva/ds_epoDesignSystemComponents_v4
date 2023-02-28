import { CKEditor } from '@ckeditor/ckeditor5-react';
import React from 'react';
import { IDummyProps } from './types';
import * as meta from '../../meta-data.json';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { editorConfiguration, data, editor } = props;
	return (
		<div ref={ref} data-epo={`epo-editor-${meta.version}`}>
			<CKEditor
				editor={editor}
				data={data}
				config={editorConfiguration}
				onReady={editor => {
					// You can store the "editor" and use when it is needed.
					console.log('Editor is ready to use!', editor);
				}}
				onChange={(event, editor) => {
					const data = editor.getData();
					console.log({ event, editor, data });
				}}
				onBlur={(event, editor) => {
					console.log('Blur.', editor);
				}}
				onFocus={(event, editor) => {
					console.log('Focus.', editor);
				}}
			/>
		</div>
	);
});
