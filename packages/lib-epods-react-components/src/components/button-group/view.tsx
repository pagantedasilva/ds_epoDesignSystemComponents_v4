import React from 'react';
import { ButtonGroup as ButtonGroupWC } from 'baseui/button-group';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../themes/epo/index';
import { IDummyProps } from './types';
import { buttonStyles } from './styles';

type EpoType = IDummyProps;
const View = (props: EpoType) => {
	const { overrides, children, segmented, ...rest } = props;
	const theme = segmented ? `bluebrand ${props.theme}` : `secondary ${props.theme}`;
	return (
		<ThemeProvider theme={Theme}>
			<ButtonGroupWC
				{...rest}
				overrides={{
					Root: {
						style: () => {
							return {
								...buttonStyles(),
							};
						},
					},
				}}
			>
				{React.Children.map(children, item => {
					console.log('theme: ', theme);
					return React.cloneElement(item, { theme: theme });
				})}
			</ButtonGroupWC>
		</ThemeProvider>
	);
};

export default View;
