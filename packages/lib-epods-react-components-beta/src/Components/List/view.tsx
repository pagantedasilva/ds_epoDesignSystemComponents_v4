import React from 'react';
import { StatefulMenu } from 'baseui/menu';
import { ThemeProvider } from 'baseui';

import { IDummyProps } from './types';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const View = (props: IDummyProps) => {
	const { items = [], ...rest } = props;
	return (
		<ThemeProvider theme={Theme}>
			<StatefulMenu items={items} {...rest} />
		</ThemeProvider>
	);
};

export default View;
