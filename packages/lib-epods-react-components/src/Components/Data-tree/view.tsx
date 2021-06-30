import React, { forwardRef } from 'react';

import { TreeTable } from 'primereact/treetable';
import { IDummyProps } from './types';
// TODO: commented lines because pending check the rollup config for sass files for mfe
// import './icons.scss';
// import './styles.scss';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { rootref, testId = 'epo-data-tree', ...rest } = props;
	return (
		<div data-testid={testId} data-epo="epo-data-tree" className="epo-data-tree">
			<TreeTable ref={rootref} {...rest}></TreeTable>
		</div>
	);
});
