import React from 'react';
import { TreeView, toggleIsExpanded } from 'baseui/tree-view';
import { ThemeProvider } from 'baseui';
import { IDummyProps } from './types';
import { Theme } from '../../themes/epo/index';
import { treeLabelStyles } from './styles';

const View = (props: IDummyProps) => {
	const [data, setData] = React.useState(props.data);
	return (
		<ThemeProvider theme={Theme}>
			<TreeView
				{...props}
				data={data}
				onToggle={node => setData((prevData: any) => toggleIsExpanded(prevData, node))}
				overrides={{
					TreeLabel: {
						style: ({ $isSelected }: any) => {
							return {
								...treeLabelStyles($isSelected),
							};
						},
					},
				}}
			/>
		</ThemeProvider>
	);
};

export default View;
