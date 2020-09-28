import React from 'react';
import { ButtonGroup as ButtonGroupWC } from 'baseui/button-group';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../themes/epo/index';
import { IDummyProps } from './types';
import { groupStyles } from './styles';
import './styles.scss';

type EpoType = IDummyProps;
const View = (props: EpoType) => {
	const { overrides, children, toolbar, segmented, ...rest } = props;
	const theme = toolbar ? `bluebrand ${props.theme}` : `secondary ${props.theme}`;
	let dataEpoAttr = 'buttongroup';
	if (toolbar) {
		dataEpoAttr = 'toolbar';
	}
	if (segmented) {
		dataEpoAttr = 'toolbar-segmented';
	}
	return (
		<ThemeProvider theme={Theme}>
			<ButtonGroupWC
				{...rest}
				overrides={{
					Root: {
						style: () => {
							return {
								...groupStyles(!!toolbar),
							};
						},
						props: {
							...{
								'data-epo': dataEpoAttr,
								className: props.spacing,
							},
						},
					},
				}}
			>
				{React.Children.map(children, item => {
					return React.cloneElement(item, { theme: theme, toolbar: !!toolbar });
				})}
			</ButtonGroupWC>
		</ThemeProvider>
	);
};

export default View;
