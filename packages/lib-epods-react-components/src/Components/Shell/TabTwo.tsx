import { TabNode } from 'flexlayout-react';
import React from 'react';
import { Button } from '../Button';
import { LayoutContainer } from './styles';

type TabTwoProps = {
	count: number;
	incrementor: Function;
	node: TabNode;
};

export default function TabTwo({ count, incrementor, node }: TabTwoProps) {
	return (
		<LayoutContainer>
			<div>
				Component name: {node.getName()} <br />
				Count: <b>{count}</b>
			</div>
			<Button onClick={() => incrementor()}>Increment</Button>
		</LayoutContainer>
	);
}
