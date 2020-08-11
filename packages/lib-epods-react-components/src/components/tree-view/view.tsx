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
			<TreeView
				data={data}
				onToggle={node => setData(prevData => toggleIsExpanded(prevData, node))}
				indentGuides={props.indentGuides}
				overrides={{
					TreeLabel: {
						style: () => {
							return {
								color: 'var(--epods--color-brand-grey)',
							};
						},
					},
					IconContainer: {
						style: () => {
							return { color: '#5E7C8F' };
						},
					},
				}}
			/>
		</ThemeProvider>
	);
};

export default View;
