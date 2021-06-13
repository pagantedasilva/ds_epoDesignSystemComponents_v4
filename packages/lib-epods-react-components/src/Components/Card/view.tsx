import React from 'react';

import { IDummyProps } from './types';
import { Card } from 'baseui/card';
import { styled, useStyletron } from '../../Themes';

import { overrides as customOverrides } from './overrides';
import { mergeOverrides } from 'baseui';
import './scss/card.scss';

export const View = React.forwardRef((props: IDummyProps, ref: any) => {
	const { headerBackground, headerEllipsis, hideSeparator, expanded, overrides, ...rest } = props;
	return (
		<Card
			{...rest}
			title={true}
			overrides={
				overrides ? mergeOverrides(customOverrides(props, ref), overrides as any) : customOverrides(props, ref)
			}
		>
			{props.children}
		</Card>
	);
});

export const CardFooter = styled('div', ({ $theme }: any) => {
	return {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginTop: $theme.dialog.footerMargin,
		width: '100%',
	};
});
