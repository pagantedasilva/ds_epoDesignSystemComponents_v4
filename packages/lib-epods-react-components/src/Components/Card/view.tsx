import React from 'react';

import { IDummyProps } from './types';
import { Card } from 'baseui/card';
import { styled, useStyletron } from '../../Themes';

import { overrides } from './overrides';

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
