import React, { useState } from 'react';

import { IDummyProps, ISmartState } from './types';
import { DataTable } from 'primereact/datatable';
import 'primeicons/primeicons.css';
import './styles.scss';
import './styles-theme.scss';
import './styles-custom.scss';

const View = (props: IDummyProps) => {
	const { value, ...rest } = props;
	return <DataTable value={value || []} {...rest}></DataTable>;
};

export default View;
