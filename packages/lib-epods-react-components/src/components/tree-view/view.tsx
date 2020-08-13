import React from 'react';
import { TreeView, toggleIsExpanded } from 'baseui/tree-view';
import { ThemeProvider } from 'baseui';
import { IDummyProps } from './types';
import { Theme } from '../../themes/epo/index';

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
								outline: $isSelected ? '2px var(--epods--color-focus) solid' : 'transparent',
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
