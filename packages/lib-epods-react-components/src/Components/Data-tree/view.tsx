import React, { forwardRef } from 'react';

import { TreeTable } from 'primereact/treetable';
import { IDummyProps } from './types';
//import './icons.scss';
//import './styles.scss';

const ViewTable = (props: IDummyProps, ref: any) => {
	const { ...rest } = props;
	return (
		<div data-epo="epo-table" className="epo-table">
			<TreeTable ref={ref} {...rest}></TreeTable>
		</div>
	);
};

export const View = forwardRef(ViewTable);
