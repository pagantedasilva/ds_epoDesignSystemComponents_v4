import React, { useState, forwardRef } from 'react';

import { IDummyProps, ISmartState } from './types';
import { TreeTable } from 'primereact/treetable';
import './styles.scss';
import './styles-theme.scss';
import './styles-custom.scss';

const View = (props: IDummyProps, ref: any) => {
	const { ...rest } = props;
	return <TreeTable ref={ref} {...rest}></TreeTable>;
};

export default forwardRef(View);
