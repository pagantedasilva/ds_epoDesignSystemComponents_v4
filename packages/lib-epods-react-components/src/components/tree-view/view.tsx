import React from 'react';
import { TreeView } from 'baseui/tree-view';
import { ThemeProvider } from 'baseui';
import { IDummyProps } from './types';
import { Theme } from '../../themes/epo/index';
import { toggleIsExpanded } from 'baseui/tree-view';

const View = (props: IDummyProps) => {
	const [data, setData] = React.useState(props.data);

	return (
		<ThemeProvider theme={Theme}>
			<TreeView data={data} onToggle={node => setData(prevData => toggleIsExpanded(prevData, node))} />
		</ThemeProvider>
	);
};

export default View;
