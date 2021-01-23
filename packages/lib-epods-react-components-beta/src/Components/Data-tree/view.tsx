import React, { forwardRef } from 'react';

import { IDummyProps } from './types';
import { TreeTable, TreeTableProps } from 'primereact/treetable';
import './styles.scss';
import './styles-theme.scss';
import './styles-custom.scss';

const ViewTable = (props: TreeTableProps, ref: any) => {
	const { ...rest } = props;
	return <TreeTable ref={ref} {...rest}></TreeTable>;
};

export const View = forwardRef(ViewTable);
