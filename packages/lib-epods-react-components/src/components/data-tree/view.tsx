import React, { useState } from 'react';

import { IDummyProps, ISmartState } from './types';
import { TreeTable } from 'primereact/treetable';
import 'primeicons/primeicons.css';
import './styles.scss';
import './styles-theme.scss';
import './styles-custom.scss';

const View = (props: IDummyProps) => {
	const { ...rest } = props;
	return <TreeTable {...rest}></TreeTable>;
};

export default View;
