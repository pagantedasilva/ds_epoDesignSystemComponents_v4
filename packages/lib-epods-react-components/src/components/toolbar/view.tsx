import React from 'react';
import { styled, ThemeProvider } from 'baseui';
import { Theme } from '../../themes/epo/index';
import { IDummyProps } from './types';

const Toolbar = styled('div', {
	display: 'inline-flex',
});

export const SplitButton = styled('div', {});

type EpoType = IDummyProps;
const View = (props: EpoType) => {
	return (
		<ThemeProvider theme={Theme}>
			<Toolbar data-epo="toolbar-group" className={props.spacing}>
				{React.Children.map(props.children, item => {
					return React.cloneElement(item, { toolbar });
				})}
			</Toolbar>
		</ThemeProvider>
	);
};

export default View;
