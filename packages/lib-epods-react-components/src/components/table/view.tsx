import React, { useState } from 'react';
import { Table } from 'baseui/table';
import { ThemeProvider } from 'baseui';

import { IDummyProps, ISmartState } from './types';
import { Theme } from '../../themes/epo/index';

const View = (props: IDummyProps) => {
	const [value, setValue] = React.useState('2');
	return (
		<ThemeProvider theme={Theme}>
			<Table {...props} columns={props.columns} data={props.data} />
		</ThemeProvider>
	);
};

export default View;
