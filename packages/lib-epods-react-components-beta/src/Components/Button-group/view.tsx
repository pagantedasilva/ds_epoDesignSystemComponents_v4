import React from 'react';
import { ButtonGroup as ButtonGroupWC } from 'baseui/button-group';
import { ThemeProvider } from 'baseui';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import { IDummyProps } from './types';
import { groupStyles } from './styles';
import './styles.scss';

type EpoType = IDummyProps;

const View = (props: EpoType) => {
	const { children, toolbar, labeled, ...rest } = props;
	const theme = toolbar ? `outline ${props.theme}` : `secondary ${props.theme}`;
	const dataEpoAttr = 'buttongroup';

	return (
		<ThemeProvider theme={Theme}>
			<ButtonGroupWC
				{...rest}
				overrides={{
					Root: {
						style: () => {
							return {
								...groupStyles(!!toolbar, !!labeled, !!props.navigationStyle),
							};
						},
						props: {
							...{
								'data-epo': dataEpoAttr,
								className: `${props.spacing} buttongroup`,
							},
						},
					},
				}}
			>
				{props.navigationStyle
					? React.Children.map(children, item => {
							return React.cloneElement(item, {
								...children.props,
								tabIndex: 0,
								theme: theme,
								for: 'buttongroups',
								navigationStyle: 'true',
							});
					  })
					: React.Children.map(children, item => {
							return React.cloneElement(item, {
								...children.props,
								tabIndex: 0,
								theme: theme,
								for: 'buttongroups',
							});
					  })}
			</ButtonGroupWC>
		</ThemeProvider>
	);
};

export default View;
