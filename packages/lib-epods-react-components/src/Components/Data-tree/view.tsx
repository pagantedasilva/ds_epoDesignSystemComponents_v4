import React, { forwardRef } from 'react';

import { TreeTable } from 'primereact/treetable';
import { IDummyProps } from './types';
import * as meta from '../../meta-data.json';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { rootref, testId = 'epo-data-tree', ...rest } = props;
	return (
		<div
			data-testid={testId}
			data-epo={`epo-data-tree-${meta.version}`}
			{...{ part: `epo-data-tree-${meta.version}` }}
			className={`epo-data-tree-${meta.version}`}
		>
			<TreeTable ref={rootref} {...rest}></TreeTable>
		</div>
	);
});
