import React from 'react';
import { StatefulTreeView, toggleIsExpanded, TreeNode } from 'baseui/tree-view';
import { ThemeProvider } from 'baseui';
import { IDummyProps } from './types';
import { overrides } from './overrides';
import { useStyletron } from '../../Themes';

export const View = (props: IDummyProps) => {
	const { ...rest } = props;
	const [css, theme] = useStyletron();

	return <StatefulTreeView {...rest} overrides={overrides(props)} />;
};
