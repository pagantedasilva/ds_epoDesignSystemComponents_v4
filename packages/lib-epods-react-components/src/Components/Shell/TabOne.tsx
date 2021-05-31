import { TabNode } from 'flexlayout-react';
import React, { useState } from 'react';
import { Button } from '../Button';
import { LayoutContainer } from './styles';

type TabOneProps = {
	count: number;
	incrementor: Function;
	node: TabNode;
};

export default function TabOne({ count, incrementor, node }: TabOneProps) {
	const [internalCount, setInternalCount] = useState(0);

	const internalIncrementor = () => {
		setInternalCount(state => state + 1);
	};
	return (
		<LayoutContainer>
			<div>
				Component name: {node.getName()} <br />
				Global count: <b>{count}</b>
			</div>
			<Button onClick={() => incrementor()}>Global increment</Button>
			<p>
				<em>The state of this counter is still available when this tab is floated and docked</em>
			</p>
			<hr />
			<div>
				Internal count: <b>{internalCount}</b>
			</div>
			<Button onClick={internalIncrementor}>Internal increment</Button>
			<p>
				<em>The state of this counter is lost when this tab is floated and docked</em>
			</p>
		</LayoutContainer>
	);
}
