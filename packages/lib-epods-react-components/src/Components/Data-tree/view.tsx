import React, { forwardRef } from 'react';

import { TreeTable } from 'primereact/treetable';
import { ISmartProps } from './types';
import meta from '../../meta-data.json';

export const View = forwardRef((props: ISmartProps, ref: any) => {
	const { size = 'default', className = '', ...rest } = props;
	const _sizesMap = {
		mini: 'p-treetable-xs ',
		compact: 'p-treetable-sm ',
		default: '',
		large: 'p-treetable-lg ',
	};
	const _size = _sizesMap[size];

	return (
		<div
			data-testid="epo-data-tree"
			data-epo={`epo-data-tree-${meta.version}`}
			{...{ part: `epo-data-tree-${meta.version}` }}
			className={`epo-data-tree-${meta.version}`}
		>
			<TreeTable ref={ref} {...rest} className={`${_size} ${className}`}></TreeTable>
		</div>
	);
});
