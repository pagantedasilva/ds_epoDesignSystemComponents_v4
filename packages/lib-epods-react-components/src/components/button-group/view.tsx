import React from 'react';
import { ButtonGroup as ButtonGroupWC } from 'baseui/button-group';
import { styled, ThemeProvider } from 'baseui';
import { Theme } from '../../themes/epo/index';
import { IDummyProps } from './types';
import { groupStyles } from './styles';
import './styles.scss';

type EpoType = IDummyProps;
const NavigationStyle = styled('div', {
	backgroundColor: 'blue',
});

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
								theme: theme,
								for: 'buttongroups',
								navigationStyle: 'true',
							});
					  })
					: React.Children.map(children, item => {
							return React.cloneElement(item, { theme: theme, for: 'buttongroups' });
					  })}
			</ButtonGroupWC>
		</ThemeProvider>
	);
};

export default View;
