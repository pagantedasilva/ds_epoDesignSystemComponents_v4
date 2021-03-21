import React from 'react';
import { TreeView } from 'baseui/tree-view';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { styled, useStyletron } from '../../Themes';
import { Theme } from '../../Themes/themeProvider/ThemeProvider';

export const View = (props: IDummyProps) => {
	const { ...rest } = props;
	const [css, theme] = useStyletron();

	return <TreeView {...rest} overrides={overrides(props)} />;
};

export const Label = styled('div', ({ $theme }: typeof Theme) => {
	return {
		display: 'flex',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginTop: $theme.dialog.footerMargin,
		width: '100%',
	};
});
