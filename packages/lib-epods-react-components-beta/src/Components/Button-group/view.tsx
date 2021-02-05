import React from 'react';
import { ButtonGroup as ButtonGroupWC } from 'baseui/button-group';
import { BaseProvider } from 'baseui';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { IDummyProps } from './types';
import './styles.scss';
import { overrides } from './overrides';

type EpoType = IDummyProps;

export const View = (props: EpoType) => {
	const { children, toolbar, labeled, ...rest } = props;
	const theme = toolbar ? `outline ${props.theme}` : `secondary ${props.theme}`;
	const dataEpoAttr = 'buttongroup';

	return (
		<BaseProvider theme={Theme}>
			<ButtonGroupWC
				{...rest}
				overrides={overrides(props, labeled, dataEpoAttr)}
			>
				{props.navigationStyle
					? React.Children.map(children, item => {
							return React.cloneElement(item, {
								...children.props,
								tabIndex: 0,
								shape:props.shape,
								size:props.size,
								theme:props.kind,
								navigationStyle: 'true',
							});
					  })
					: React.Children.map(children, item => {
							return React.cloneElement(item, {
								...children.props,
								shape:props.shape,
								size:"compact",
								theme:props.kind,
								tabIndex: 0,
							});
					  })}
			</ButtonGroupWC>
		</BaseProvider>
	);
};
