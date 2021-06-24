import React, { forwardRef } from 'react';

import { TreeTable } from 'primereact/treetable';
import { IDummyProps } from './types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { rootref, ...rest } = props;
	return (
		<div data-epo="epo-table" {...{ part: 'epo-table' }} className="epo-table">
			<TreeTable ref={rootref} {...rest}></TreeTable>
		</div>
	);
});
