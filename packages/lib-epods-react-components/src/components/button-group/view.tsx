import React from 'react';
import { ButtonGroup as ButtonGroupWC } from 'baseui/button-group';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../themes/epo/index';
import { IDummyProps } from './types';

type EpoType = IDummyProps;
const View = (props: EpoType) => {
	const { overrides, children, ...rest } = props;
	return (
		<ThemeProvider theme={Theme}>
			<ButtonGroupWC
				{...rest}
				overrides={{
					Root: {
						style: () => {
							return { borderRadius: '4px', overflow: 'hidden', display: 'inline-block' };
						},
					},
				}}
			>
				{props.children}
			</ButtonGroupWC>
		</ThemeProvider>
	);
};

export default View;
