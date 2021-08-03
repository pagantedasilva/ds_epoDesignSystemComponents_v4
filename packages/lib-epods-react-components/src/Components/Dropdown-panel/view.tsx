import React from 'react';
import { Button } from '../Button';
import { Panel as PanelBW } from 'baseui/accordion';
import { IDummyProps } from './types';
import {
	decoupledPanelPanelContainerCoverStyles,
	decoupledPanelPanelContainerStyles,
	decoupledPanelContentStyles,
} from './styles';

type EpoDType = IDummyProps;

export const DecoupledPanel = (props: EpoDType) => {
	return (
		<ul style={{ position: 'relative', margin: '0', padding: '0' }}>
			<PanelBW
				expanded={props.expanded}
				overrides={{
					PanelContainer: {
						style: props.cover
							? decoupledPanelPanelContainerCoverStyles
							: decoupledPanelPanelContainerStyles,
					},
					Header: { style: { display: 'none' } },
					Content: decoupledPanelContentStyles(props),
				}}
			>
				{props.children}
			</PanelBW>
		</ul>
	);
};
