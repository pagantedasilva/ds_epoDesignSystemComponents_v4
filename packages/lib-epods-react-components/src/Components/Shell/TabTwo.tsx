import { TabNode } from 'flexlayout-react';
import React from 'react';
import { Button } from '../Button';
import { LayoutContainer, BoldText } from './styles';

type TabTwoProps = {
	count: number;
	incrementor: Function;
	node: TabNode;
};

export default function TabTwo({ count, incrementor, node }: TabTwoProps) {
	return (
		<LayoutContainer>
			<div>
				<div>Component name: {node.getName()}</div>
				Count: <BoldText>{count}</BoldText>
			</div>
			<Button onClick={() => incrementor()}>Increment</Button>
		</LayoutContainer>
	);
}
