import React from 'react';

import { IDummyProps } from './types';
import { Card } from 'baseui/card';
import { styled, useStyletron } from '../../Themes';

import { overrides } from './overrides';
import { css } from '@storybook/theming';

export const View = (props: IDummyProps) => {
	return (
		<Card {...props} title={true} overrides={overrides(props)}>
			{props.children}
		</Card>
	);
};

export const CardFooter = styled('div', ({ $theme }: any) => {
	return {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginTop: $theme.dialog.footerMargin,
		width: '100%',
	};
});

export const CardBody = ({ children, ...args }: any) => {
	const [css, theme]: any = useStyletron();
	return (
		<div
			{...args}
			className={css({
				position: 'absolute',
				left: '0',
				top: '0',
				bottom: '0',
				display: 'flex',
				flexDirection: 'column',
			})}
		>
			<div className={css({ flexGrow: '1', padding: '15px' })}>{children}</div>
		</div>
	);
};
