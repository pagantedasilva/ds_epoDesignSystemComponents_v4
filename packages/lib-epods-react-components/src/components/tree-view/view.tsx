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
				overrides={{
					TreeLabel: {
						style: ({ $isSelected }: any) => {
							return {
								outline: $isSelected ? '2px var(--epods--color-focus) solid' : 'transparent solid',
								backgroundColor: $isSelected
									? 'var(--epods--color-signal-info-background)'
									: 'transparent',
								':hover': { backgroundColor: 'var(--epods--color-signal-info-background)' },
							};
						},
					},
				}}
			/>
		</ThemeProvider>
	);
};

export default View;
