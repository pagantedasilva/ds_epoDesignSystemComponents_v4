import React from 'react';
import { EPOEditor } from './epo-editor';
import './_editor.scss';

export const View = () => {
	return (
		<div data-epo={`epo-editor`}>
			<EPOEditor />
		</div>
	);
};
