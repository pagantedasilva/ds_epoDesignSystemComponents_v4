import React, { forwardRef } from 'react';

import { TreeTable } from 'primereact/treetable';
import { IDummyProps } from './types';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { rootref, testId = 'epo-data-tree', ...rest } = props;
	return (
		<div data-testid={testId} data-epo="epo-data-tree" {...{ part: 'epo-table' }} className="epo-data-tree">
			<TreeTable ref={rootref} {...rest}></TreeTable>
		</div>
	);
});
