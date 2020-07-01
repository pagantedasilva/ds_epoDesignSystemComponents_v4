/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { ListItem, ListItemLabel } from 'baseui/list';
import { ThemeProvider } from 'baseui';

import { IDummyProps } from './types';
import { Theme } from '../../themes/epo/index';
import { Icon } from '../icon';

const View = (props: IDummyProps) => {
	const { children, overrides, ...rest } = props;
	return (
		<ThemeProvider theme={Theme}>
			<ListItem {...rest}>
				<ListItemLabel>{children}</ListItemLabel>
			</ListItem>
		</ThemeProvider>
	);
};

export default View;
