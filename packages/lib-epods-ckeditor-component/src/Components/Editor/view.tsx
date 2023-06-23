import React from 'react';
import { EPOEditor } from './epo-editor';
import './_editor.scss';
import { ISmartProps } from './types';

export const View = (props: ISmartProps) => {
	return (
		<div data-epo={`epo-editor`}>
			<EPOEditor {...props} />
		</div>
	);
};
