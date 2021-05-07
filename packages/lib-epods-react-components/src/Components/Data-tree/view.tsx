import React, { forwardRef } from 'react';

import { TreeTable, TreeTableProps } from 'primereact/treetable';
//import './icons.scss';
//import './styles.scss';

const ViewTable = (props: TreeTableProps, ref: any) => {
	const { ...rest } = props;
	return (
		<div data-epo="epo-table" className="epo-table">
			<TreeTable ref={ref} {...rest}></TreeTable>
		</div>
	);
};

export const View = forwardRef(ViewTable);
