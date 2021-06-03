import React, { forwardRef } from 'react';

import { TreeTable } from 'primereact/treetable';
import { IDummyProps } from './types';
import './icons.scss';
import './styles.scss'; // These styles overrides the prime react styles, please don't remove

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { rootref, ...rest } = props;
	return (
		<div data-epo="epo-table" className="epo-table">
			<TreeTable ref={rootref} {...rest}></TreeTable>
		</div>
	);
});
