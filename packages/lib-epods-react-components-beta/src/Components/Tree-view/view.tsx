import React from 'react';
import { TreeView, toggleIsExpanded, TreeNode } from 'baseui/tree-view';
import { ThemeProvider } from 'baseui';
import { IDummyProps } from './types';
import { Theme } from '../../Themes/epo/themeProvider/ThemeProvider';
import './styles.scss';
import { overrides } from './overrides';

export const View = (props: IDummyProps) => {
	const [data, setData] = React.useState(props.data);
	const { trayNavigation, onToggle, ...rest } = props;
	const dataEpoAttr = trayNavigation ? 'tree-view-nav' : 'tree-view';

	return (
		<ThemeProvider theme={Theme}>
			<TreeView
				{...rest}
				data={data}
				onToggle={node => {
					setData((prevData: any) => toggleIsExpanded(prevData, node));
					onToggle && onToggle(node);
				}}
				overrides={overrides(props, dataEpoAttr, trayNavigation)}
			/>
		</ThemeProvider>
	);
};
