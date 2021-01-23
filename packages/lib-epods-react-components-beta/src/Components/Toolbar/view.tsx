import React from 'react';
import { styled, ThemeProvider } from 'baseui';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { IDummyProps } from './types';

const Toolbar = styled('div', {
	display: 'inline-flex',
});

type EpoType = IDummyProps;
const View = (props: EpoType) => {
	return (
		<ThemeProvider theme={Theme}>
			<Toolbar data-epo="toolbar-group" className={`${props.spacing} toolbar-group`}>
				{React.Children.map(props.children, item => {
					return React.cloneElement(item, { toolbar });
				})}
			</Toolbar>
		</ThemeProvider>
	);
};

export default View;
