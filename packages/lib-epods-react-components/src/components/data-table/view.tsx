import React, { useState } from 'react';

import { IDummyProps, ISmartState } from './types';
import { DataTable } from 'primereact/datatable';
import './styles.scss';
import './styles-theme.scss';

const View = (props: IDummyProps) => {
	const {value = [], ...rest} = props
	return (
		<DataTable value={[]} {...props}></DataTable>
	);
};

export default View;
